// UI screen definition for Warehouses. Rendered by shared table/form components.
export const screen = {
  "id": "warehouses",
  "label": "Warehouses",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Warehouses",
    "description": "Set up local warehouse locations for receiving, issuing and tracking inventory.",
    "add": "Add warehouse",
    "fields": [
      [
        "name",
        "Warehouse name"
      ],
      [
        "code",
        "Warehouse code"
      ],
      [
        "address",
        "Address"
      ],
      [
        "capacity",
        "Capacity",
        "number"
      ],
      [
        "manager",
        "Manager"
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
      "name",
      "Warehouse"
    ],
    [
      "code",
      "Code"
    ],
    [
      "address",
      "Address"
    ],
    [
      "manager",
      "Manager"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
