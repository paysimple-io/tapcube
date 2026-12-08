# Tapcube (Cube) plugin

An [Agent Plugin](https://agent-plugins.org/) that gives AI agents access to **Cube (Tapcube)**, a card-payments system for transportation, nonprofits and pop-up shops, through its HTTP API. It bundles a zero-dependency stdio MCP server (Node 18+) and one skill that tells agents when to use the tools and to confirm before any write.

- API docs: https://tapcube.co/api-docs (OpenAPI spec: https://tapcube.co/openapi.json)
- Site: https://tapcube.co

## What it does

The MCP server exposes 45 tools that map one-to-one onto documented API operations: 12 read tools and 33 write tools. The tool schemas are generated from the OpenAPI spec, so request fields are exactly the documented ones.

Data shape (fields observed in live responses):

`Transaction { _id, status, amount, total, fee, created_at, processed_at, full_name, email, payment_method, ... user, device, campaign, organization, session, contact }`

Related shapes: `Contact` owns pledges, credit blocks, UIDs and saved payment methods. `Campaign` groups transactions and pledges. `Device` is a payment terminal.

## Install

**Cursor IDE, local:**

```bash
git clone https://github.com/paysimple-io/tapcube ~/.cursor/plugins/local/tapcube
```

Or copy this folder to `~/.cursor/plugins/local/tapcube`.

**Cursor Marketplace:** install the published `tapcube` plugin from the Marketplace (once listed).

Requires Node.js 18 or newer on the `PATH`, since the server uses the built-in `fetch` and `FormData`.

## Configure

The server reads its credentials from the environment of the process that launches it. The Agent Plugins 1.0 format has no user-configurable `variables` field and expands only `${PLUGIN_ROOT}` and `${PLUGIN_DATA}`, so no key is stored in `mcp.json`.

| Variable | Purpose |
| --- | --- |
| `CUBE_API_KEY` | Your organization's API key, sent as the `X-API-Key` header. Each org's key is private and scoped to that org's data. |
| `CUBE_BEARER_TOKEN` | Alternative: a JWT sent as `Authorization: Bearer …`. Used only if `CUBE_API_KEY` is unset. |
| `CUBE_BASE_URL` | Optional. Defaults to `https://tapcube.co`. |

Keep keys out of the repo and of chat. A literal unexpanded placeholder such as `${CUBE_API_KEY}` is treated as unset. With no credential, tool calls return a clean "auth not configured" error. An invalid key returns `Cube API 401 (authentication failed)`.

## Tools

Reads are tagged `READ-ONLY`. Writes are tagged `WRITES (METHOD /path)` and carry MCP annotations `readOnlyHint: false`; deletes and money-related tools also set `destructiveHint: true`.

| `cube_list_transactions` | GET | `/transactions/admin` | Read | List Transactions (payments), newest first, with filters. Use include='pledge,teams' to expand references. |
| `cube_get_transaction` | GET | `/transactions/{id}` | Read | Get one Transaction by id. |
| `cube_import_transaction` | POST | `/transactions` | **WRITE** | Import (record) a Transaction with the given fields. Creates a transaction record; docs call it an import and do not say it charges a card. |
| `cube_email_receipt` | POST | `/transactions/receipt/{id}/email` | **WRITE** | Send a Transaction's receipt by email to the given address (sends an email to a third party). |
| `cube_process_payment` | POST | `/redeem` | **WRITE — MOVES MONEY** | MOVES MONEY: processes a payment for a UID (may charge the UID's saved amount or products). Always check `error` and `transaction_error` in the result even on HTTP 200. |
| `cube_record_cash_payment` | POST | `/redeem/cash` | **WRITE** | Record a cash or check payment for a contact (creates a Transaction). Check `error` and `transaction_error` in the result even on HTTP 200. |
| `cube_record_offline_payment` | POST | `/redeem/offline` | **WRITE** | Record an offline payment for a contact (creates a Transaction). Check `error` and `transaction_error` in the result even on HTTP 200. |
| `cube_list_contacts` | GET | `/contacts` | Read | List and search Contacts (customers / cardholders). |
| `cube_get_contact` | GET | `/contacts/{id}` | Read | Get one Contact by id. |
| `cube_create_contact` | POST | `/contacts` | **WRITE** | Create a Contact. |
| `cube_update_contact` | POST | `/contacts/{id}` | **WRITE** | Update one Contact (email and auto-refill settings only). |
| `cube_delete_contact` | DELETE | `/contacts/{id}` | **WRITE** | Delete one Contact. |
| `cube_bulk_update_contacts` | POST | `/contacts/bulk` | **WRITE** | Bulk update Contacts: apply `patch` (city/state) to every id in `ids`. |
| `cube_import_contacts` | POST | `/contacts/import` | **WRITE** | Import Contacts from a local CSV file (multipart upload as `csvFile`). |
| `cube_add_contact_uid` | POST | `/contacts/{id}/uids` | **WRITE** | Add a UID (card/tag identifier) to a Contact. |
| `cube_remove_contact_uid` | DELETE | `/contacts/{id}/uids` | **WRITE** | Remove a UID from a Contact. |
| `cube_disable_contact_uid` | POST | `/contacts/{id}/disable-uid` | **WRITE** | Disable a Contact's UID so it can no longer be used. |
| `cube_enable_contact_uid` | POST | `/contacts/{id}/enable-uid` | **WRITE** | Enable a Contact's UID. |
| `cube_set_uid_amount` | POST | `/contacts/{id}/uids/{uidId}/amount` | **WRITE** | Set or clear (amount=null) the saved charge amount of a UID. Affects what a later payment on that UID charges. |
| `cube_set_uid_products` | POST | `/contacts/{id}/uids/{uidId}/products` | **WRITE** | Set or clear the product list of a UID. Affects what a later payment on that UID charges. |
| `cube_list_contact_payment_methods` | GET | `/contacts/{id}/payment-methods` | Read | List a Contact's saved payment methods. |
| `cube_save_payment_method` | POST | `/contacts/{id}/payment-methods` | **WRITE** | Save a payment method (raw card details or encoded reader data) on a Contact. Handles sensitive card data. |
| `cube_delete_payment_method` | DELETE | `/contacts/{id}/payment-methods/{token}` | **WRITE** | Delete a Contact's saved payment method by token. |
| `cube_set_default_payment_method` | POST | `/contacts/{id}/payment-methods/default` | **WRITE** | Set a Contact's default payment method by token. |
| `cube_list_contact_credits` | GET | `/contacts/{contactId}/credits` | Read | List a Contact's credit blocks. |
| `cube_create_contact_credits` | POST | `/contacts/{contactId}/credits` | **WRITE — MOVES MONEY** | MOVES MONEY (possibly): creates or purchases a credit block for a Contact; docs say 'Create or purchase credits' and do not say when a card is charged (`manual` is documented only as a boolean). |
| `cube_update_contact_credit` | POST | `/contacts/{contactId}/credits/{creditId}` | **WRITE** | Update a Contact's credit block. |
| `cube_delete_contact_credit` | DELETE | `/contacts/{contactId}/credits/{creditId}` | **WRITE** | Delete a Contact's credit block. |
| `cube_preview_credit_usage` | POST | `/contacts/{contactId}/credits/preview` | **WRITE** | Preview credit usage for an amount. Docs call it a preview but do not state it has no side effects, so it is treated as a POST write. |
| `cube_list_pledges` | GET | `/pledges` | Read | Global Pledge list. |
| `cube_list_contact_pledges` | GET | `/contacts/{contactId}/pledges` | Read | List Pledges for one Contact. |
| `cube_get_contact_pledge` | GET | `/contacts/{contactId}/pledges/{pledgeId}` | Read | Get one Pledge of a Contact. |
| `cube_create_pledge` | POST | `/contacts/{contactId}/pledges` | **WRITE** | Create a Pledge for a Contact. |
| `cube_update_pledge` | POST | `/contacts/{contactId}/pledges/{pledgeId}` | **WRITE** | Update a Pledge (amount, comments, recurring). |
| `cube_delete_pledge` | DELETE | `/contacts/{contactId}/pledges/{pledgeId}` | **WRITE** | Delete a Pledge. |
| `cube_list_campaigns` | GET | `/campaigns` | Read | List Campaigns, optionally by name. |
| `cube_delete_campaign` | DELETE | `/campaigns/{id}` | **WRITE** | Delete a Campaign. |
| `cube_list_devices` | GET | `/devices` | Read | List terminal Devices. |
| `cube_get_device` | GET | `/devices/{id}` | Read | Get one Device by id. |
| `cube_assign_device` | POST | `/devices/assign` | **WRITE** | Assign a Device (`_id`) to a user. |
| `cube_bulk_update_devices` | POST | `/devices/bulk` | **WRITE** | Bulk update Devices: apply `patch` (language, enable_search, status) to every id in `ids`. |
| `cube_import_devices` | POST | `/devices/import` | **WRITE** | Import Devices from a local CSV file (multipart upload as `csvFile`). |
| `cube_delete_device` | DELETE | `/devices/{id}` | **WRITE** | Delete a Device. |
| `cube_set_transfer_window` | POST | `/organizations/{id}` | **WRITE** | Set an Organization's free-transfer window in minutes (0 disables). User accounts cannot update settings. |
| `cube_upload_portal_logo` | POST | `/organizations/{id}/portal-logo` | **WRITE** | Upload an Organization's portal logo from a local image file (multipart upload as `logo`; PNG/JPG/WEBP/GIF/SVG, max 5 MB). |

## Safety

- **Confirm writes:** Agents must tell the user exactly what a write tool will do (tool, target ids, amounts, fields) and wait for an explicit yes before calling it. The bundled skill says this.
- **Money:** `cube_process_payment` can move money. `cube_create_contact_credits` is "Create or purchase credits", so it may charge. Payment results can carry `error` or `transaction_error` even on HTTP 200, so always check them.
- **Card data:** `cube_save_payment_method` accepts raw card details. Never log or echo them.
- **Sensitive fields:** API responses are returned as-is, including contact PINs and saved-payment-method tokens. Don't repeat them unless the user asks.
- **Emails:** `cube_email_receipt` sends an email to a third party.
- **Deletes and bulk updates** are hard to undo. Confirm twice when the target set is large or ambiguous.
- **Key scope:** The API key is organization-scoped. Anyone with the key can use every tool the org's role allows.

## Documentation gaps

- `DELETE /contacts/bulk` is documented with no request body or parameters, so it is **not** exposed: there is no documented way to say which contacts to delete.
- `DELETE /contacts/{id}/uids` says the UID can also go in a JSON body. Only the documented `uid` query parameter is supported.
- There is no documented refund endpoint, although `GET /transactions/{id}` returns `canRefund` and `refund` fields.
- The spec describes no response schemas for the GET endpoints. The data shapes above come from observed live responses.
- Money units and the `created_at` time unit are not stated.
- It is unclear what `manual` does on credit creation, whether `credits/preview` has side effects, and how `POST /redeem` determines the amount for a UID.
- The OpenAPI spec titles the API "Pushka API".

## Layout

```
plugin.json                     Agent Plugin manifest
mcp.json                        stdio MCP server config
server/index.mjs                zero-dependency JSON-RPC stdio server
server/tools.mjs                tool definitions generated from openapi.json
skills/cube-payments/SKILL.md   when to use the tools, and the confirm-before-write rule
```

## License

MIT © 2026 Luzy Brody
