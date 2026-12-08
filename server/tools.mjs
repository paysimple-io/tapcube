// GENERATED from https://tapcube.co/openapi.json (46 operations; 1 skipped, see README note in SKILL/report). Do not hand-edit schemas.
export const TOOLS = [
 {
  "name": "cube_list_transactions",
  "method": "GET",
  "path": "/transactions/admin",
  "query": [
   "amount",
   "campaign",
   "campaign.name",
   "contact",
   "created_at",
   "device.imei",
   "include",
   "organization",
   "organization.legal_name",
   "payment_method",
   "session",
   "skip",
   "sort",
   "take",
   "user",
   "user.email",
   "user.last_name"
  ],
  "body": null,
  "fileField": null,
  "description": "READ-ONLY. List Transactions (payments), newest first, with filters. Use include='pledge,teams' to expand references.",
  "annotations": {
   "readOnlyHint": true,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "amount": {
     "type": "number",
     "description": "Exact numeric amount."
    },
    "campaign": {
     "type": "string",
     "description": "Campaign ObjectId."
    },
    "campaign.name": {
     "type": "string",
     "description": "Campaign name search; requires more than two characters."
    },
    "contact": {
     "type": "string",
     "description": "Contact ObjectId."
    },
    "created_at": {
     "type": "string",
     "description": "One date, `start,end`, or a date array."
    },
    "device.imei": {
     "type": "string",
     "description": "IMEI or device-code search; requires more than three characters."
    },
    "include": {
     "type": "string",
     "description": "Optional comma-separated references to populate and return: `pledge`, `teams` (for example, `include=pledge,teams`). Unknown names are ignored. Applies to JSON responses only."
    },
    "organization": {
     "type": "string",
     "description": "Organization ObjectId for owner requests."
    },
    "organization.legal_name": {
     "type": "string",
     "description": "Organization name search; requires more than two characters."
    },
    "payment_method": {
     "type": "string",
     "description": "`cash`, `offline`, `credit`/`credits`, or card text."
    },
    "session": {
     "type": "string",
     "description": "Session ObjectId. A valid value disables pagination."
    },
    "skip": {
     "type": "integer",
     "default": 0,
     "description": "Records to skip; defaults to `0`."
    },
    "sort": {
     "type": "string",
     "default": "-created_at",
     "description": "Sort expression such as `created_at` or `-created_at`; defaults to `-created_at`."
    },
    "take": {
     "type": "integer",
     "default": 100,
     "description": "Maximum records; defaults to `100`. No maximum is enforced."
    },
    "user": {
     "type": "string",
     "description": "User ObjectId."
    },
    "user.email": {
     "type": "string",
     "description": "Email/phone search; requires more than three characters."
    },
    "user.last_name": {
     "type": "string",
     "description": "First/last name search; requires more than two characters."
    }
   },
   "required": [],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_get_transaction",
  "method": "GET",
  "path": "/transactions/{id}",
  "query": [],
  "body": null,
  "fileField": null,
  "description": "READ-ONLY. Get one Transaction by id.",
  "annotations": {
   "readOnlyHint": true,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "id": {
     "type": "string"
    }
   },
   "required": [
    "id"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_import_transaction",
  "method": "POST",
  "path": "/transactions",
  "query": [],
  "body": "json",
  "fileField": null,
  "description": "WRITES (POST /transactions): changes live Cube data. Confirm with the user first. Import (record) a Transaction with the given fields. Creates a transaction record; docs call it an import and do not say it charges a card.",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": false,
   "idempotentHint": false,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "amount": {
     "type": "integer"
    },
    "fee": {
     "type": "integer"
    },
    "status": {
     "type": "string"
    },
    "card_type": {
     "type": "string"
    },
    "card_ending": {
     "type": "string"
    },
    "first_name": {
     "type": "string"
    },
    "last_name": {
     "type": "string"
    },
    "email": {
     "type": "string"
    },
    "contact": {
     "type": "string"
    },
    "campaign": {
     "type": "string"
    },
    "source": {
     "type": "string"
    }
   },
   "required": [],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_email_receipt",
  "method": "POST",
  "path": "/transactions/receipt/{id}/email",
  "query": [],
  "body": "json",
  "fileField": null,
  "description": "WRITES (POST /transactions/receipt/{id}/email): changes live Cube data. Confirm with the user first. Send a Transaction's receipt by email to the given address (sends an email to a third party).",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": true,
   "idempotentHint": false,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "id": {
     "type": "string"
    },
    "email": {
     "type": "string"
    }
   },
   "required": [
    "id"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_process_payment",
  "method": "POST",
  "path": "/redeem",
  "query": [],
  "body": "json",
  "fileField": null,
  "description": "WRITES — MOVES MONEY / CHARGES. Confirm with the user first. MOVES MONEY: processes a payment for a UID (may charge the UID's saved amount or products). Always check `error` and `transaction_error` in the result even on HTTP 200.",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": true,
   "idempotentHint": false,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "uid": {
     "type": "string"
    }
   },
   "required": [],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_record_cash_payment",
  "method": "POST",
  "path": "/redeem/cash",
  "query": [],
  "body": "json",
  "fileField": null,
  "description": "WRITES (POST /redeem/cash): changes live Cube data. Confirm with the user first. Record a cash or check payment for a contact (creates a Transaction). Check `error` and `transaction_error` in the result even on HTTP 200.",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": false,
   "idempotentHint": false,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "amount": {
     "type": "integer"
    },
    "contact_id": {
     "type": "string"
    }
   },
   "required": [],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_record_offline_payment",
  "method": "POST",
  "path": "/redeem/offline",
  "query": [],
  "body": "json",
  "fileField": null,
  "description": "WRITES (POST /redeem/offline): changes live Cube data. Confirm with the user first. Record an offline payment for a contact (creates a Transaction). Check `error` and `transaction_error` in the result even on HTTP 200.",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": false,
   "idempotentHint": false,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "amount": {
     "type": "integer"
    },
    "contact_id": {
     "type": "string"
    }
   },
   "required": [],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_list_contacts",
  "method": "GET",
  "path": "/contacts",
  "query": [
   "fields",
   "organization",
   "q",
   "skip",
   "sort",
   "take"
  ],
  "body": null,
  "fileField": null,
  "description": "READ-ONLY. List and search Contacts (customers / cardholders).",
  "annotations": {
   "readOnlyHint": true,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "fields": {
     "type": "string",
     "description": "Comma-separated fields used with `q`."
    },
    "organization": {
     "type": "string",
     "description": "Owner-only organization filter."
    },
    "q": {
     "type": "string",
     "description": "Search text."
    },
    "skip": {
     "type": "integer",
     "description": "Records to skip. No skip is applied by default."
    },
    "sort": {
     "type": "string",
     "default": "-created_at",
     "description": "Sort expression; defaults to `-created_at`."
    },
    "take": {
     "type": "integer",
     "default": 1000,
     "description": "Maximum records. Defaults to `1000` for organization/owner roles."
    }
   },
   "required": [],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_get_contact",
  "method": "GET",
  "path": "/contacts/{id}",
  "query": [],
  "body": null,
  "fileField": null,
  "description": "READ-ONLY. Get one Contact by id.",
  "annotations": {
   "readOnlyHint": true,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "id": {
     "type": "string"
    }
   },
   "required": [
    "id"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_create_contact",
  "method": "POST",
  "path": "/contacts",
  "query": [],
  "body": "json",
  "fileField": null,
  "description": "WRITES (POST /contacts): changes live Cube data. Confirm with the user first. Create a Contact.",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": false,
   "idempotentHint": false,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "first_name": {
     "type": "string"
    },
    "last_name": {
     "type": "string"
    },
    "email": {
     "type": "string"
    },
    "pin": {
     "type": "string"
    },
    "organization": {
     "type": "string"
    },
    "custom_data": {
     "type": "array",
     "items": {
      "type": "object",
      "properties": {
       "key": {
        "type": "string"
       },
       "value": {
        "type": "string"
       }
      }
     }
    }
   },
   "required": [],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_update_contact",
  "method": "POST",
  "path": "/contacts/{id}",
  "query": [],
  "body": "json",
  "fileField": null,
  "description": "WRITES (POST /contacts/{id}): changes live Cube data. Confirm with the user first. Update one Contact (email and auto-refill settings only).",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": true,
   "idempotentHint": false,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "id": {
     "type": "string"
    },
    "email": {
     "type": "string"
    },
    "auto_refill": {
     "type": "boolean"
    },
    "auto_refill_amount": {
     "type": "integer"
    },
    "auto_refill_threshold": {
     "type": "integer"
    }
   },
   "required": [
    "id"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_delete_contact",
  "method": "DELETE",
  "path": "/contacts/{id}",
  "query": [],
  "body": null,
  "fileField": null,
  "description": "WRITES (DELETE /contacts/{id}): changes live Cube data. Confirm with the user first. Delete one Contact.",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": true,
   "idempotentHint": true,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "id": {
     "type": "string"
    }
   },
   "required": [
    "id"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_bulk_update_contacts",
  "method": "POST",
  "path": "/contacts/bulk",
  "query": [],
  "body": "json",
  "fileField": null,
  "description": "WRITES (POST /contacts/bulk): changes live Cube data. Confirm with the user first. Bulk update Contacts: apply `patch` (city/state) to every id in `ids`.",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": true,
   "idempotentHint": false,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "ids": {
     "type": "array",
     "items": {
      "type": "string"
     }
    },
    "patch": {
     "type": "object",
     "properties": {
      "city": {
       "type": "string"
      },
      "state": {
       "type": "string"
      }
     }
    }
   },
   "required": [],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_import_contacts",
  "method": "POST",
  "path": "/contacts/import",
  "query": [],
  "body": "multipart",
  "fileField": "csvFile",
  "description": "WRITES (POST /contacts/import): changes live Cube data. Confirm with the user first. Import Contacts from a local CSV file (multipart upload as `csvFile`).",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": false,
   "idempotentHint": false,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "organization": {
     "type": "string",
     "description": "Organization ObjectId. Required when it cannot be inferred from the authenticated account."
    },
    "file_path": {
     "type": "string",
     "description": "Absolute path of a local file on the machine running this plugin; it is uploaded as the multipart field `csvFile`. CSV file containing the contacts to import."
    }
   },
   "required": [
    "file_path"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_add_contact_uid",
  "method": "POST",
  "path": "/contacts/{id}/uids",
  "query": [],
  "body": "json",
  "fileField": null,
  "description": "WRITES (POST /contacts/{id}/uids): changes live Cube data. Confirm with the user first. Add a UID (card/tag identifier) to a Contact.",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": false,
   "idempotentHint": false,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "id": {
     "type": "string"
    },
    "uid": {
     "type": "string"
    }
   },
   "required": [
    "id"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_remove_contact_uid",
  "method": "DELETE",
  "path": "/contacts/{id}/uids",
  "query": [
   "uid"
  ],
  "body": null,
  "fileField": null,
  "description": "WRITES (DELETE /contacts/{id}/uids): changes live Cube data. Confirm with the user first. Remove a UID from a Contact.",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": true,
   "idempotentHint": true,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "id": {
     "type": "string"
    },
    "uid": {
     "type": "string",
     "description": "UID to remove when it is not supplied in the JSON body."
    }
   },
   "required": [
    "id"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_disable_contact_uid",
  "method": "POST",
  "path": "/contacts/{id}/disable-uid",
  "query": [],
  "body": "json",
  "fileField": null,
  "description": "WRITES (POST /contacts/{id}/disable-uid): changes live Cube data. Confirm with the user first. Disable a Contact's UID so it can no longer be used.",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": true,
   "idempotentHint": false,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "id": {
     "type": "string"
    },
    "uid": {
     "type": "string"
    }
   },
   "required": [
    "id"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_enable_contact_uid",
  "method": "POST",
  "path": "/contacts/{id}/enable-uid",
  "query": [],
  "body": "json",
  "fileField": null,
  "description": "WRITES (POST /contacts/{id}/enable-uid): changes live Cube data. Confirm with the user first. Enable a Contact's UID.",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": false,
   "idempotentHint": false,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "id": {
     "type": "string"
    },
    "uid": {
     "type": "string"
    }
   },
   "required": [
    "id"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_set_uid_amount",
  "method": "POST",
  "path": "/contacts/{id}/uids/{uidId}/amount",
  "query": [],
  "body": "json",
  "fileField": null,
  "description": "WRITES (POST /contacts/{id}/uids/{uidId}/amount): changes live Cube data. Confirm with the user first. Set or clear (amount=null) the saved charge amount of a UID. Affects what a later payment on that UID charges.",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": true,
   "idempotentHint": false,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "id": {
     "type": "string"
    },
    "uidId": {
     "type": "string"
    },
    "amount": {
     "anyOf": [
      {
       "type": "number",
       "exclusiveMinimum": 0
      },
      {
       "type": "string",
       "description": "A numeric string representing a finite positive amount."
      },
      {
       "type": "null"
      }
     ],
     "description": "Saved UID charge amount. Use null to clear it."
    }
   },
   "required": [
    "id",
    "uidId",
    "amount"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_set_uid_products",
  "method": "POST",
  "path": "/contacts/{id}/uids/{uidId}/products",
  "query": [],
  "body": "json",
  "fileField": null,
  "description": "WRITES (POST /contacts/{id}/uids/{uidId}/products): changes live Cube data. Confirm with the user first. Set or clear the product list of a UID. Affects what a later payment on that UID charges.",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": true,
   "idempotentHint": false,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "id": {
     "type": "string"
    },
    "uidId": {
     "type": "string"
    },
    "products": {
     "type": "array",
     "items": {
      "type": "object",
      "properties": {
       "product_id": {
        "type": "string"
       },
       "qty": {
        "type": "integer"
       }
      }
     }
    }
   },
   "required": [
    "id",
    "uidId"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_list_contact_payment_methods",
  "method": "GET",
  "path": "/contacts/{id}/payment-methods",
  "query": [],
  "body": null,
  "fileField": null,
  "description": "READ-ONLY. List a Contact's saved payment methods.",
  "annotations": {
   "readOnlyHint": true,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "id": {
     "type": "string"
    }
   },
   "required": [
    "id"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_save_payment_method",
  "method": "POST",
  "path": "/contacts/{id}/payment-methods",
  "query": [],
  "body": "json",
  "fileField": null,
  "description": "WRITES (POST /contacts/{id}/payment-methods): changes live Cube data. Confirm with the user first. Save a payment method (raw card details or encoded reader data) on a Contact. Handles sensitive card data.",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": false,
   "idempotentHint": false,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "id": {
     "type": "string"
    },
    "cardNumber": {
     "type": "string",
     "description": "Card number. Required with `expMonth` and `expYear` when `paymentData` is not supplied."
    },
    "expMonth": {
     "type": "string",
     "description": "Two-digit expiration month."
    },
    "expYear": {
     "type": "string",
     "description": "Two- or four-digit expiration year."
    },
    "cvv": {
     "type": "string",
     "description": "Card verification value."
    },
    "zip": {
     "type": "string",
     "description": "Billing postal code."
    },
    "name": {
     "type": "string",
     "description": "Cardholder name."
    },
    "paymentData": {
     "type": "string",
     "description": "Encoded reader data used instead of the raw card fields."
    },
    "makeDefault": {
     "type": "boolean",
     "default": true,
     "description": "Whether to make the saved method the contact default."
    }
   },
   "required": [
    "id"
   ],
   "additionalProperties": false,
   "anyOf": [
    {
     "required": [
      "cardNumber",
      "expMonth",
      "expYear"
     ]
    },
    {
     "required": [
      "paymentData"
     ]
    }
   ]
  }
 },
 {
  "name": "cube_delete_payment_method",
  "method": "DELETE",
  "path": "/contacts/{id}/payment-methods/{token}",
  "query": [],
  "body": null,
  "fileField": null,
  "description": "WRITES (DELETE /contacts/{id}/payment-methods/{token}): changes live Cube data. Confirm with the user first. Delete a Contact's saved payment method by token.",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": true,
   "idempotentHint": true,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "id": {
     "type": "string"
    },
    "token": {
     "type": "string"
    }
   },
   "required": [
    "id",
    "token"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_set_default_payment_method",
  "method": "POST",
  "path": "/contacts/{id}/payment-methods/default",
  "query": [],
  "body": "json",
  "fileField": null,
  "description": "WRITES (POST /contacts/{id}/payment-methods/default): changes live Cube data. Confirm with the user first. Set a Contact's default payment method by token.",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": true,
   "idempotentHint": false,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "id": {
     "type": "string"
    },
    "token": {
     "type": "string",
     "description": "Payment-method token to make the default."
    },
    "last4": {
     "type": "string",
     "description": "Last four card digits for display."
    },
    "brand": {
     "type": "string",
     "description": "Card brand for display."
    }
   },
   "required": [
    "id",
    "token"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_list_contact_credits",
  "method": "GET",
  "path": "/contacts/{contactId}/credits",
  "query": [],
  "body": null,
  "fileField": null,
  "description": "READ-ONLY. List a Contact's credit blocks.",
  "annotations": {
   "readOnlyHint": true,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "contactId": {
     "type": "string"
    }
   },
   "required": [
    "contactId"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_create_contact_credits",
  "method": "POST",
  "path": "/contacts/{contactId}/credits",
  "query": [],
  "body": "json",
  "fileField": null,
  "description": "WRITES — MOVES MONEY / CHARGES. Confirm with the user first. MOVES MONEY (possibly): creates or purchases a credit block for a Contact; docs say 'Create or purchase credits' and do not say when a card is charged (`manual` is documented only as a boolean).",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": true,
   "idempotentHint": false,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "contactId": {
     "type": "string"
    },
    "totalUnits": {
     "type": "integer"
    },
    "regular_unit_value": {
     "type": "integer"
    },
    "discount_unit_value": {
     "type": "integer"
    },
    "expires_at": {
     "type": "string"
    },
    "credits_expires_at": {
     "type": "string"
    },
    "manual": {
     "type": "boolean"
    }
   },
   "required": [
    "contactId"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_update_contact_credit",
  "method": "POST",
  "path": "/contacts/{contactId}/credits/{creditId}",
  "query": [],
  "body": "json",
  "fileField": null,
  "description": "WRITES (POST /contacts/{contactId}/credits/{creditId}): changes live Cube data. Confirm with the user first. Update a Contact's credit block.",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": true,
   "idempotentHint": false,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "contactId": {
     "type": "string"
    },
    "creditId": {
     "type": "string"
    },
    "totalUnits": {
     "type": "integer"
    },
    "regular_unit_value": {
     "type": "integer"
    },
    "discount_unit_value": {
     "type": "integer"
    },
    "expires_at": {
     "type": "string"
    },
    "credits_expires_at": {
     "type": "string"
    }
   },
   "required": [
    "contactId",
    "creditId"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_delete_contact_credit",
  "method": "DELETE",
  "path": "/contacts/{contactId}/credits/{creditId}",
  "query": [],
  "body": null,
  "fileField": null,
  "description": "WRITES (DELETE /contacts/{contactId}/credits/{creditId}): changes live Cube data. Confirm with the user first. Delete a Contact's credit block.",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": true,
   "idempotentHint": true,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "contactId": {
     "type": "string"
    },
    "creditId": {
     "type": "string"
    }
   },
   "required": [
    "contactId",
    "creditId"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_preview_credit_usage",
  "method": "POST",
  "path": "/contacts/{contactId}/credits/preview",
  "query": [],
  "body": "json",
  "fileField": null,
  "description": "WRITES (POST /contacts/{contactId}/credits/preview): changes live Cube data. Confirm with the user first. Preview credit usage for an amount. Docs call it a preview but do not state it has no side effects, so it is treated as a POST write.",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": false,
   "idempotentHint": false,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "contactId": {
     "type": "string"
    },
    "amount": {
     "type": "integer"
    },
    "credit_product_ids": {
     "type": "array",
     "items": {
      "type": "string"
     }
    }
   },
   "required": [
    "contactId"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_list_pledges",
  "method": "GET",
  "path": "/pledges",
  "query": [
   "skip",
   "sort",
   "take"
  ],
  "body": null,
  "fileField": null,
  "description": "READ-ONLY. Global Pledge list.",
  "annotations": {
   "readOnlyHint": true,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "skip": {
     "type": "integer",
     "default": 0,
     "description": "Records to skip; defaults to `0`."
    },
    "sort": {
     "type": "string",
     "default": "-created_at",
     "description": "Sort expression such as `created_at` or `-created_at`; defaults to `-created_at`."
    },
    "take": {
     "type": "integer",
     "default": 20,
     "description": "Maximum records; defaults to `20`. There is no server-side cap."
    }
   },
   "required": [],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_list_contact_pledges",
  "method": "GET",
  "path": "/contacts/{contactId}/pledges",
  "query": [],
  "body": null,
  "fileField": null,
  "description": "READ-ONLY. List Pledges for one Contact.",
  "annotations": {
   "readOnlyHint": true,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "contactId": {
     "type": "string"
    }
   },
   "required": [
    "contactId"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_get_contact_pledge",
  "method": "GET",
  "path": "/contacts/{contactId}/pledges/{pledgeId}",
  "query": [],
  "body": null,
  "fileField": null,
  "description": "READ-ONLY. Get one Pledge of a Contact.",
  "annotations": {
   "readOnlyHint": true,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "contactId": {
     "type": "string"
    },
    "pledgeId": {
     "type": "string"
    }
   },
   "required": [
    "contactId",
    "pledgeId"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_create_pledge",
  "method": "POST",
  "path": "/contacts/{contactId}/pledges",
  "query": [],
  "body": "json",
  "fileField": null,
  "description": "WRITES (POST /contacts/{contactId}/pledges): changes live Cube data. Confirm with the user first. Create a Pledge for a Contact.",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": false,
   "idempotentHint": false,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "contactId": {
     "type": "string"
    },
    "amount": {
     "type": "integer"
    },
    "installments": {
     "type": "boolean"
    },
    "recurring": {
     "type": "boolean"
    },
    "campaign": {
     "type": "string"
    },
    "comments": {
     "type": "string"
    },
    "custom_data": {
     "type": "array",
     "items": {
      "type": "object",
      "properties": {
       "key": {
        "type": "string"
       },
       "value": {
        "type": "string"
       }
      }
     }
    }
   },
   "required": [
    "contactId"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_update_pledge",
  "method": "POST",
  "path": "/contacts/{contactId}/pledges/{pledgeId}",
  "query": [],
  "body": "json",
  "fileField": null,
  "description": "WRITES (POST /contacts/{contactId}/pledges/{pledgeId}): changes live Cube data. Confirm with the user first. Update a Pledge (amount, comments, recurring).",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": true,
   "idempotentHint": false,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "contactId": {
     "type": "string"
    },
    "pledgeId": {
     "type": "string"
    },
    "amount": {
     "type": "integer"
    },
    "comments": {
     "type": "string"
    },
    "recurring": {
     "type": "boolean"
    }
   },
   "required": [
    "contactId",
    "pledgeId"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_delete_pledge",
  "method": "DELETE",
  "path": "/contacts/{contactId}/pledges/{pledgeId}",
  "query": [],
  "body": null,
  "fileField": null,
  "description": "WRITES (DELETE /contacts/{contactId}/pledges/{pledgeId}): changes live Cube data. Confirm with the user first. Delete a Pledge.",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": true,
   "idempotentHint": true,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "contactId": {
     "type": "string"
    },
    "pledgeId": {
     "type": "string"
    }
   },
   "required": [
    "contactId",
    "pledgeId"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_list_campaigns",
  "method": "GET",
  "path": "/campaigns",
  "query": [
   "organization",
   "term"
  ],
  "body": null,
  "fileField": null,
  "description": "READ-ONLY. List Campaigns, optionally by name.",
  "annotations": {
   "readOnlyHint": true,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "organization": {
     "type": "string",
     "description": "Organization ObjectId. Used only when the authenticated user does not already have an organization."
    },
    "term": {
     "type": "string",
     "description": "Case-insensitive campaign name search."
    }
   },
   "required": [],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_delete_campaign",
  "method": "DELETE",
  "path": "/campaigns/{id}",
  "query": [],
  "body": null,
  "fileField": null,
  "description": "WRITES (DELETE /campaigns/{id}): changes live Cube data. Confirm with the user first. Delete a Campaign.",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": true,
   "idempotentHint": true,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "id": {
     "type": "string"
    }
   },
   "required": [
    "id"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_list_devices",
  "method": "GET",
  "path": "/devices",
  "query": [
   "available",
   "filter",
   "q",
   "skip",
   "sort",
   "take",
   "term"
  ],
  "body": null,
  "fileField": null,
  "description": "READ-ONLY. List terminal Devices.",
  "annotations": {
   "readOnlyHint": true,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "available": {
     "type": "boolean",
     "description": "When truthy, restricts results to devices without an assigned `user`."
    },
    "filter": {
     "type": "object",
     "additionalProperties": true,
     "description": "Filter fields using bracket notation. Supported operators: `eq`, `ne`, `gt`, `gte`, `lt`, `lte`, `contains`, `notcontains`, `startswith`, `endswith`, `in`, `nin`, `isblank`, and `isnotblank`. Pass an object, e.g. {\"status\":{\"eq\":\"Active\"}}; it is sent as bracket-notation query params (filter[status][eq]=Active)."
    },
    "q": {
     "type": "string",
     "description": "Case-insensitive search across `sim`, `imei`, and `name`."
    },
    "skip": {
     "type": "integer",
     "default": 0,
     "description": "Number of records to skip. Defaults to `0`."
    },
    "sort": {
     "type": "string",
     "default": "-created_at",
     "description": "Mongoose sort expression, such as `name` or `-created_at`. Defaults to `-created_at`."
    },
    "take": {
     "type": "integer",
     "default": 50,
     "description": "Maximum number of records to return. Defaults to `50`. There is currently no server-side maximum."
    },
    "term": {
     "type": "string",
     "description": "Same search as `q`, but also restricts results to devices without an assigned `user`."
    }
   },
   "required": [],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_get_device",
  "method": "GET",
  "path": "/devices/{id}",
  "query": [],
  "body": null,
  "fileField": null,
  "description": "READ-ONLY. Get one Device by id.",
  "annotations": {
   "readOnlyHint": true,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "id": {
     "type": "string"
    }
   },
   "required": [
    "id"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_assign_device",
  "method": "POST",
  "path": "/devices/assign",
  "query": [],
  "body": "json",
  "fileField": null,
  "description": "WRITES (POST /devices/assign): changes live Cube data. Confirm with the user first. Assign a Device (`_id`) to a user.",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": true,
   "idempotentHint": false,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "_id": {
     "type": "string"
    },
    "user": {
     "type": "string"
    }
   },
   "required": [],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_bulk_update_devices",
  "method": "POST",
  "path": "/devices/bulk",
  "query": [],
  "body": "json",
  "fileField": null,
  "description": "WRITES (POST /devices/bulk): changes live Cube data. Confirm with the user first. Bulk update Devices: apply `patch` (language, enable_search, status) to every id in `ids`.",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": true,
   "idempotentHint": false,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "ids": {
     "type": "array",
     "items": {
      "type": "string"
     }
    },
    "patch": {
     "type": "object",
     "properties": {
      "language": {
       "type": "string"
      },
      "enable_search": {
       "type": "boolean"
      },
      "status": {
       "type": "string"
      }
     }
    }
   },
   "required": [],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_import_devices",
  "method": "POST",
  "path": "/devices/import",
  "query": [],
  "body": "multipart",
  "fileField": "csvFile",
  "description": "WRITES (POST /devices/import): changes live Cube data. Confirm with the user first. Import Devices from a local CSV file (multipart upload as `csvFile`).",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": false,
   "idempotentHint": false,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "organization": {
     "type": "string",
     "description": "Optional organization ObjectId applied to every imported row."
    },
    "file_path": {
     "type": "string",
     "description": "Absolute path of a local file on the machine running this plugin; it is uploaded as the multipart field `csvFile`. CSV file containing the devices to import."
    }
   },
   "required": [
    "file_path"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_delete_device",
  "method": "DELETE",
  "path": "/devices/{id}",
  "query": [],
  "body": null,
  "fileField": null,
  "description": "WRITES (DELETE /devices/{id}): changes live Cube data. Confirm with the user first. Delete a Device.",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": true,
   "idempotentHint": true,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "id": {
     "type": "string"
    }
   },
   "required": [
    "id"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_set_transfer_window",
  "method": "POST",
  "path": "/organizations/{id}",
  "query": [],
  "body": "json",
  "fileField": null,
  "description": "WRITES (POST /organizations/{id}): changes live Cube data. Confirm with the user first. Set an Organization's free-transfer window in minutes (0 disables). User accounts cannot update settings.",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": true,
   "idempotentHint": false,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "id": {
     "type": "string"
    },
    "transfer_window_minutes": {
     "type": "number",
     "minimum": 0,
     "default": 0,
     "description": "Transfer window in minutes. Zero disables transfers. Allows one transfer after a recent approved transaction; fractional minutes are supported. Omit to preserve the current setting."
    }
   },
   "required": [
    "id"
   ],
   "additionalProperties": false
  }
 },
 {
  "name": "cube_upload_portal_logo",
  "method": "POST",
  "path": "/organizations/{id}/portal-logo",
  "query": [],
  "body": "multipart",
  "fileField": "logo",
  "description": "WRITES (POST /organizations/{id}/portal-logo): changes live Cube data. Confirm with the user first. Upload an Organization's portal logo from a local image file (multipart upload as `logo`; PNG/JPG/WEBP/GIF/SVG, max 5 MB).",
  "annotations": {
   "readOnlyHint": false,
   "destructiveHint": true,
   "idempotentHint": false,
   "openWorldHint": true
  },
  "inputSchema": {
   "type": "object",
   "properties": {
    "id": {
     "type": "string"
    },
    "file_path": {
     "type": "string",
     "description": "Absolute path of a local file on the machine running this plugin; it is uploaded as the multipart field `logo`. PNG, JPG, WEBP, GIF, or SVG image. Maximum size: 5 MB."
    }
   },
   "required": [
    "id",
    "file_path"
   ],
   "additionalProperties": false
  }
 }
];
