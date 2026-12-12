// UI screen definition for Customers. Rendered by shared table/form components.
export const screen = {
  "id": "customers",
  "label": "Customers",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Customers",
    "description": "One shared customer list for your organization.",
    "add": "Add customer",
    "fields": [
      [
        "name",
        "Customer name"
      ],
      [
        "email",
        "Email",
        "email"
      ],
      [
        "company",
        "Company"
      ],
      [
        "phone",
        "Phone"
      ],
      [
        "owner",
        "Account owner"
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
      "Customer"
    ],
    [
      "email",
      "Email"
    ],
    [
      "phone",
      "Phone"
    ],
    [
      "owner",
      "Owner"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
