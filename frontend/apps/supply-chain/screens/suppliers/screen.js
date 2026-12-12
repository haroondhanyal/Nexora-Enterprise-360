// UI screen definition for Suppliers. Rendered by shared table/form components.
export const screen = {
  "id": "suppliers",
  "label": "Suppliers",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Suppliers",
    "description": "Keep vendor contact, tax and payment-term details in the shared workspace.",
    "add": "Add supplier",
    "fields": [
      [
        "name",
        "Supplier name"
      ],
      [
        "email",
        "Email",
        "email"
      ],
      [
        "phone",
        "Phone"
      ],
      [
        "taxId",
        "Tax ID"
      ],
      [
        "contact",
        "Contact person"
      ],
      [
        "paymentTerms",
        "Payment terms"
      ],
      [
        "status",
        "Status",
        "select",
        "Active|Pending|Inactive"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Supplier"
    ],
    [
      "email",
      "Email"
    ],
    [
      "contact",
      "Contact"
    ],
    [
      "paymentTerms",
      "Terms"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
