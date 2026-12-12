// Per-module UI definition; rendered through shared forms and tables.
export const screen = {
  "id": "supplier_bills",
  "label": "Supplier bills",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Supplier bills",
    "description": "Track accounts payable balances and due dates for suppliers.",
    "add": "Add supplier bill",
    "fields": [
      [
        "name",
        "Supplier invoice number"
      ],
      [
        "supplierId",
        "Supplier",
        "relation",
        "suppliers"
      ],
      [
        "billDate",
        "Bill date",
        "date"
      ],
      [
        "dueDate",
        "Due date",
        "date"
      ],
      [
        "amount",
        "Bill total",
        "number"
      ],
      [
        "paidAmount",
        "Paid to date",
        "number"
      ],
      [
        "status",
        "Status",
        "select",
        "Draft|Submitted|Approved|Partially paid|Paid|Void"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Bill"
    ],
    [
      "supplierId",
      "Supplier"
    ],
    [
      "billDate",
      "Bill date"
    ],
    [
      "dueDate",
      "Due"
    ],
    [
      "amount",
      "Total"
    ],
    [
      "paidAmount",
      "Paid"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
