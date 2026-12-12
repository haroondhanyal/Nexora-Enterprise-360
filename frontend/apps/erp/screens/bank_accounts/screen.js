// Per-module UI definition; rendered through shared forms and tables.
export const screen = {
  "id": "bank_accounts",
  "label": "Bank accounts",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Bank accounts",
    "description": "Keep local bank account records for reconciliation. Store only the last four digits.",
    "add": "Add bank account",
    "fields": [
      [
        "name",
        "Account name"
      ],
      [
        "accountNumberLast4",
        "Account number \u00b7 last 4"
      ],
      [
        "currency",
        "Currency"
      ],
      [
        "openingBalance",
        "Opening balance",
        "number"
      ],
      [
        "status",
        "Status",
        "select",
        "Active|Inactive"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Account"
    ],
    [
      "accountNumberLast4",
      "Last 4"
    ],
    [
      "currency",
      "Currency"
    ],
    [
      "openingBalance",
      "Opening balance"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
