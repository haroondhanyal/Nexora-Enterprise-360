// Per-module UI definition; rendered through shared forms and tables.
export const screen = {
  "id": "supplier_bill_payments",
  "label": "Supplier bill payments",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Supplier bill payments",
    "description": "Post supplier bill payments and update payable balances.",
    "add": "Add supplier bill payment",
    "fields": [
      [
        "name",
        "Payment reference"
      ],
      [
        "supplierBillId",
        "Supplier bill",
        "relation",
        "supplier_bills"
      ],
      [
        "paidDate",
        "Payment date",
        "date"
      ],
      [
        "amount",
        "Amount",
        "number"
      ],
      [
        "method",
        "Method",
        "select",
        "Cash|Bank transfer|Card|Cheque|Other"
      ],
      [
        "reference",
        "Bank / cheque reference"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Payment"
    ],
    [
      "supplierBillId",
      "Supplier bill"
    ],
    [
      "paidDate",
      "Date"
    ],
    [
      "amount",
      "Amount"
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
