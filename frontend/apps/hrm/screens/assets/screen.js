// UI screen definition for Assets. Rendered by shared table/form components.
export const screen = {
  "id": "assets",
  "label": "Assets",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Assets",
    "description": "Track company equipment, assignment, value and condition.",
    "add": "Add asset",
    "fields": [
      [
        "name",
        "Asset name"
      ],
      [
        "category",
        "Category"
      ],
      [
        "serialNumber",
        "Serial number"
      ],
      [
        "assignedTo",
        "Assigned to"
      ],
      [
        "purchaseDate",
        "Purchase date",
        "date"
      ],
      [
        "value",
        "Asset value",
        "number"
      ],
      [
        "condition",
        "Condition",
        "select",
        "New|Good|Fair|Needs repair|Retired"
      ],
      [
        "status",
        "Status",
        "select",
        "Available|Assigned|Maintenance|Retired"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Asset"
    ],
    [
      "category",
      "Category"
    ],
    [
      "serialNumber",
      "Serial no."
    ],
    [
      "assignedTo",
      "Assigned to"
    ],
    [
      "value",
      "Value"
    ],
    [
      "condition",
      "Condition"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
