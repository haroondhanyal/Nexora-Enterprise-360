// Per-module UI definition; rendered through shared forms and tables.
export const screen = {
  "id": "bank_transactions",
  "label": "Bank transactions",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Bank transactions",
    "description": "Record or import local statement rows, then match each to a recorded payment.",
    "add": "Add bank transaction",
    "fields": [
      [
        "name",
        "Statement reference"
      ],
      [
        "bankAccountId",
        "Bank account",
        "relation",
        "bank_accounts"
      ],
      [
        "transactionDate",
        "Transaction date",
        "date"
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
        "direction",
        "Money direction",
        "select",
        "In|Out"
      ],
      [
        "paymentModule",
        "Payment record type",
        "select",
        "payments|supplier_bill_payments",
        true
      ],
      [
        "paymentId",
        "Payment record ID"
      ],
      [
        "status",
        "Status",
        "select",
        "Unmatched|Reconciled|Ignored"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Reference"
    ],
    [
      "bankAccountId",
      "Bank account"
    ],
    [
      "transactionDate",
      "Date"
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
      "direction",
      "Direction"
    ],
    [
      "paymentModule",
      "Payment type"
    ],
    [
      "paymentId",
      "Payment ID"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
