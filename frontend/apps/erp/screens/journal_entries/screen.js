// UI screen definition for Journal entries. Rendered by shared table/form components.
export const screen = {
  "id": "journal_entries",
  "label": "Journal entries",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Journal entries",
    "description": "Record balanced debit and credit entries between two accounts.",
    "add": "Add journal entry",
    "fields": [
      [
        "name",
        "Entry reference"
      ],
      [
        "entryDate",
        "Entry date",
        "date"
      ],
      [
        "debitAccountCode",
        "Debit account",
        "relation",
        "accounts"
      ],
      [
        "creditAccountCode",
        "Credit account",
        "relation",
        "accounts"
      ],
      [
        "description",
        "Description"
      ],
      [
        "amount",
        "Amount",
        "number"
      ],
      [
        "reference",
        "Source reference"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Entry"
    ],
    [
      "entryDate",
      "Date"
    ],
    [
      "debitAccountCode",
      "Debit account"
    ],
    [
      "creditAccountCode",
      "Credit account"
    ],
    [
      "description",
      "Description"
    ],
    [
      "amount",
      "Amount"
    ],
    [
      "reference",
      "Reference"
    ]
  ]
};
