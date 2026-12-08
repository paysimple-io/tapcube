#!/usr/bin/env node
// Cube (Tapcube) MCP server: reads and writes (writes are labelled and annotated). Zero dependencies: newline-delimited JSON-RPC 2.0 over stdio + fetch.
// Config (environment): CUBE_API_KEY (X-API-Key) or CUBE_BEARER_TOKEN (JWT); optional CUBE_BASE_URL.
import { createInterface } from "node:readline";
import { readFile } from "node:fs/promises";
import { basename, extname } from "node:path";
import { TOOLS } from "./tools.mjs";

const BASE_URL = (clean(process.env.CUBE_BASE_URL) || "https://tapcube.co").replace(/\/+$/, "");
const API_KEY = clean(process.env.CUBE_API_KEY);
const BEARER = clean(process.env.CUBE_BEARER_TOKEN);
const PROTOCOL = "2024-11-05";

// A client that does not expand "${VAR}" leaves it literal; treat that as unset.
function clean(v) { v = (v ?? "").trim(); return v && !/^\$\{.*\}$/.test(v) ? v : ""; }

const BY_NAME = new Map(TOOLS.map((t) => [t.name, t]));

// --- Minimal JSON-Schema subset validator (type, enum, minimum, exclusiveMinimum, items, properties, required, anyOf, additionalProperties:false).
function typeOk(t, v) {
  switch (t) {
    case "string": return typeof v === "string";
    case "integer": return Number.isInteger(v);
    case "number": return typeof v === "number" && Number.isFinite(v);
    case "boolean": return typeof v === "boolean";
    case "array": return Array.isArray(v);
    case "object": return v !== null && typeof v === "object" && !Array.isArray(v);
    case "null": return v === null;
    default: return true;
  }
}
function check(schema, v, at) {
  if (schema.anyOf) {
    const errs = schema.anyOf.map((s) => check(s, v, at));
    if (!errs.some((e) => e === null)) return `${at}: does not match any allowed form (${errs.join("; ")})`;
  }
  if (schema.type && !typeOk(schema.type, v)) return `${at}: expected ${schema.type}`;
  if (schema.enum && !schema.enum.includes(v)) return `${at}: must be one of ${schema.enum.join(", ")}`;
  if (typeof v === "number") {
    if (schema.minimum !== undefined && v < schema.minimum) return `${at}: must be >= ${schema.minimum}`;
    if (schema.exclusiveMinimum !== undefined && v <= schema.exclusiveMinimum) return `${at}: must be > ${schema.exclusiveMinimum}`;
  }
  if (Array.isArray(v) && schema.items) for (let i = 0; i < v.length; i++) { const e = check(schema.items, v[i], `${at}[${i}]`); if (e) return e; }
  if (typeOk("object", v) && (schema.properties || schema.required)) {
    for (const r of schema.required ?? []) if (v[r] === undefined) return `${at}.${r}: required`;
    for (const [k, val] of Object.entries(v)) {
      const sub = schema.properties?.[k];
      if (!sub) { if (schema.additionalProperties === false) return `${at}.${k}: unknown field`; continue; }
      const e = check(sub, val, `${at}.${k}`); if (e) return e;
    }
  }
  return null;
}

// Query serialisation: scalars as-is; objects/arrays in bracket notation (filter[status][eq]=Active, filter[or][0][status][eq]=Active).
function addQuery(params, key, val) {
  if (val === undefined || val === null) return;
  if (Array.isArray(val)) val.forEach((x, i) => addQuery(params, `${key}[${i}]`, x));
  else if (typeof val === "object") for (const [k, x] of Object.entries(val)) addQuery(params, `${key}[${k}]`, x);
  else params.append(key, String(val));
}

const MIME = { csv: "text/csv", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", gif: "image/gif", svg: "image/svg+xml" };

async function callApi(tool, args = {}) {
  if (typeof args !== "object" || args === null || Array.isArray(args)) return fail("Arguments must be an object.");
  const bad = check(tool.inputSchema, args, "args");
  if (bad) return fail(`Invalid arguments for ${tool.name}: ${bad}`);
  if (!API_KEY && !BEARER) {
    return fail("Cube auth is not configured: set CUBE_API_KEY (X-API-Key) or CUBE_BEARER_TOKEN in the environment that launches this plugin.");
  }
  const props = tool.inputSchema.properties;
  const pathNames = new Set();
  const path = tool.path.replace(/\{(\w+)\}/g, (_, p) => { pathNames.add(p); return encodeURIComponent(String(args[p])); });
  const url = new URL(BASE_URL + path);
  const bodyArgs = {};
  let filePath;
  for (const [k, v] of Object.entries(args)) {
    if (pathNames.has(k) || v === undefined) continue;
    if (tool.query.includes(k)) addQuery(url.searchParams, k, v);
    else if (k === "file_path") filePath = v;
    else bodyArgs[k] = v;
  }
  const headers = { Accept: "application/json", "X-Requested-With": "XMLHttpRequest" };
  if (API_KEY) headers["X-API-Key"] = API_KEY; else headers.Authorization = `Bearer ${BEARER}`;
  const init = { method: tool.method, headers, signal: AbortSignal.timeout(60000) };
  if (tool.body === "json") {
    headers["Content-Type"] = "application/json";
    init.body = JSON.stringify(bodyArgs);
  } else if (tool.body === "multipart") {
    let bytes;
    try { bytes = await readFile(filePath); } catch (e) { return fail(`Cannot read file_path: ${e.message}`); }
    if (tool.fileField === "logo" && bytes.length > 5 * 1024 * 1024) return fail("Logo exceeds the documented 5 MB maximum.");
    const form = new FormData();
    for (const [k, v] of Object.entries(bodyArgs)) form.append(k, String(v));
    const ext = extname(filePath).slice(1).toLowerCase();
    form.append(tool.fileField, new Blob([bytes], { type: MIME[ext] ?? "application/octet-stream" }), basename(filePath));
    init.body = form; // fetch sets the multipart Content-Type with boundary
  }
  let res;
  try { res = await fetch(url, init); }
  catch (e) { return fail(`Network error calling Cube: ${e.message}`); }
  const text = await res.text();
  let body; try { body = JSON.parse(text); } catch { body = text; }
  if (!res.ok) return fail(`Cube API ${res.status}${res.status === 401 ? " (authentication failed)" : ""}: ${typeof body === "string" ? body.slice(0, 500) : JSON.stringify(body)}`);
  return { content: [{ type: "text", text: typeof body === "string" ? (body || `(empty ${res.status} response)`) : JSON.stringify(body, null, 2) }] };
}
const fail = (text) => ({ isError: true, content: [{ type: "text", text }] });

async function handle(msg) {
  switch (msg.method) {
    case "initialize":
      return { protocolVersion: PROTOCOL, capabilities: { tools: {} }, serverInfo: { name: "tapcube", version: "0.2.0" } };
    case "ping": return {};
    case "tools/list":
      return { tools: TOOLS.map(({ name, description, inputSchema, annotations }) => ({ name, description, inputSchema, annotations })) };
    case "tools/call": {
      const tool = BY_NAME.get(msg.params?.name);
      if (!tool) throw rpcError(-32602, `Unknown tool: ${msg.params?.name}`);
      return callApi(tool, msg.params?.arguments ?? {});
    }
    default: throw rpcError(-32601, `Method not found: ${msg.method}`);
  }
}
const rpcError = (code, message) => Object.assign(new Error(message), { code });
const send = (o) => process.stdout.write(JSON.stringify(o) + "\n");

createInterface({ input: process.stdin }).on("line", async (line) => {
  if (!line.trim()) return;
  let msg;
  try { msg = JSON.parse(line); } catch { return send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }); }
  if (msg.id === undefined) return; // notifications (e.g. notifications/initialized) need no reply
  try { send({ jsonrpc: "2.0", id: msg.id, result: await handle(msg) }); }
  catch (e) { send({ jsonrpc: "2.0", id: msg.id, error: { code: e.code ?? -32603, message: e.message } }); }
});
