// UI screen definition for Quotations. Rendered by shared table/form components.
export const screen = {
  "id": "quotations",
  "label": "Quotations",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Quotations",
    "description": "Prepare and track customer quotations.",
    "add": "Create quotation",
    "fields": [
      [
        "name",
        "Quotation title"
      ],
      [
        "customer",
        "Customer"
      ],
      [
        "amount",
        "Amount",
        "number"
      ],
      [
        "validUntil",
        "Valid until",
        "date"
      ],
      [
        "status",
        "Status",
        "select",
        "Draft|Sent|Accepted|Declined|Expired"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Quotation"
    ],
    [
      "customer",
      "Customer"
    ],
    [
      "amount",
      "Amount"
    ],
    [
      "validUntil",
      "Valid until"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
