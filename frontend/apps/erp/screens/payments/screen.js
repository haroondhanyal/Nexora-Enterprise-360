// UI screen definition for Payments. Rendered by shared table/form components.
export const screen = {
  "id": "payments",
  "label": "Payments",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Payments",
    "description": "Record customer payments against an invoice.",
    "add": "Record payment",
    "fields": [
      [
        "name",
        "Payment reference"
      ],
      [
        "invoiceId",
        "Invoice",
        "relation",
        "invoices"
      ],
      [
        "amount",
        "Amount",
        "number"
      ],
      [
        "paymentDate",
        "Payment date",
        "date"
      ],
      [
        "method",
        "Method",
        "select",
        "Cash|Bank transfer|Card|Cheque|Other"
      ],
      [
        "reference",
        "Bank or receipt reference"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Payment"
    ],
    [
      "invoiceId",
      "Invoice"
    ],
    [
      "amount",
      "Amount"
    ],
    [
      "paymentDate",
      "Date"
    ],
    [
      "method",
      "Method"
    ],
    [
      "reference",
      "Reference"
    ]
  ]
};
