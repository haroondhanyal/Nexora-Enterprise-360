// UI screen definition for Contracts. Rendered by shared table/form components.
export const screen = {
  "id": "contracts",
  "label": "Contracts",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Contracts",
    "description": "Keep customer agreements and end dates organized.",
    "add": "Add contract",
    "fields": [
      [
        "name",
        "Contract name"
      ],
      [
        "customer",
        "Customer"
      ],
      [
        "startDate",
        "Start date",
        "date"
      ],
      [
        "endDate",
        "End date",
        "date"
      ],
      [
        "owner",
        "Owner"
      ],
      [
        "status",
        "Status",
        "select",
        "Draft|Active|Expired|Terminated"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Contract"
    ],
    [
      "customer",
      "Customer"
    ],
    [
      "startDate",
      "Start"
    ],
    [
      "endDate",
      "End"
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
