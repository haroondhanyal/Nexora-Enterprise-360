// UI screen definition for Accounts. Rendered by shared table/form components.
export const screen = {
  "id": "accounts",
  "label": "Accounts",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Chart of accounts",
    "description": "Maintain the local account list used by journal entry records.",
    "add": "Add account",
    "fields": [
      [
        "name",
        "Account name"
      ],
      [
        "code",
        "Account code"
      ],
      [
        "accountType",
        "Account type",
        "select",
        "Asset|Liability|Equity|Income|Expense"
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
      "code",
      "Code"
    ],
    [
      "name",
      "Account"
    ],
    [
      "accountType",
      "Type"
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
