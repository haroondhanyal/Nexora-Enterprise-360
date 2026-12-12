// UI screen definition for Fleet. Rendered by shared table/form components.
export const screen = {
  "id": "fleet",
  "label": "Fleet",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Fleet",
    "description": "Keep vehicles, capacity and availability organized.",
    "add": "Add vehicle",
    "fields": [
      [
        "name",
        "Vehicle name"
      ],
      [
        "registration",
        "Registration number"
      ],
      [
        "vehicleType",
        "Vehicle type",
        "select",
        "Van|Truck|Trailer|Other"
      ],
      [
        "capacity",
        "Capacity (kg)",
        "number"
      ],
      [
        "status",
        "Status",
        "select",
        "Available|Maintenance|Inactive"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Vehicle"
    ],
    [
      "registration",
      "Registration"
    ],
    [
      "vehicleType",
      "Type"
    ],
    [
      "capacity",
      "Capacity kg"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
