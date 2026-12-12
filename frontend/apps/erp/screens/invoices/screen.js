// UI screen definition for Invoices. Rendered by shared table/form components.
export const screen = {
  "id": "invoices",
  "label": "Invoices",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Invoices",
    "description": "Create customer receivables and track payment status.",
    "add": "Create invoice",
    "fields": [
      [
        "name",
        "Invoice number"
      ],
      [
        "customerId",
        "Customer",
        "relation",
        "customers"
      ],
      [
        "shipmentId",
        "Shipment",
        "relation",
        "shipments",
        true
      ],
      [
        "amount",
        "Invoice amount",
        "number"
      ],
      [
        "issueDate",
        "Issue date",
        "date"
      ],
      [
        "dueDate",
        "Due date",
        "date"
      ],
      [
        "status",
        "Status",
        "select",
        "Draft|Sent"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Invoice"
    ],
    [
      "customerId",
      "Customer"
    ],
    [
      "shipmentId",
      "Shipment"
    ],
    [
      "amount",
      "Amount"
    ],
    [
      "issueDate",
      "Issued"
    ],
    [
      "dueDate",
      "Due"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
