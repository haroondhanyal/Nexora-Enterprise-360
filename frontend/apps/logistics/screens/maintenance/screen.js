// UI screen definition for Vehicle maintenance. Rendered by shared table/form components.
export const screen = {
  "id": "maintenance",
  "label": "Vehicle maintenance",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Vehicle maintenance",
    "description": "Record fleet service, maintenance dates and costs.",
    "add": "Add service record",
    "fields": [
      [
        "name",
        "Service record"
      ],
      [
        "vehicleId",
        "Vehicle",
        "relation",
        "fleet"
      ],
      [
        "serviceType",
        "Service type"
      ],
      [
        "serviceDate",
        "Service date",
        "date"
      ],
      [
        "cost",
        "Cost",
        "number"
      ],
      [
        "notes",
        "Notes"
      ],
      [
        "status",
        "Status",
        "select",
        "Scheduled|Completed|Cancelled"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Service record"
    ],
    [
      "vehicleId",
      "Vehicle"
    ],
    [
      "serviceType",
      "Type"
    ],
    [
      "serviceDate",
      "Date"
    ],
    [
      "cost",
      "Cost"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
