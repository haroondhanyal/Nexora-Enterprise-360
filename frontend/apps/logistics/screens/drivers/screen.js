// UI screen definition for Drivers. Rendered by shared table/form components.
export const screen = {
  "id": "drivers",
  "label": "Drivers",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Drivers",
    "description": "Manage driver details, licences and availability.",
    "add": "Add driver",
    "fields": [
      [
        "name",
        "Driver name"
      ],
      [
        "email",
        "Email",
        "email"
      ],
      [
        "licenseNumber",
        "Licence number"
      ],
      [
        "licenseExpiry",
        "Licence expiry",
        "date"
      ],
      [
        "phone",
        "Phone"
      ],
      [
        "status",
        "Status",
        "select",
        "Available|On leave|Inactive"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Driver"
    ],
    [
      "licenseNumber",
      "Licence"
    ],
    [
      "licenseExpiry",
      "Licence expiry"
    ],
    [
      "phone",
      "Phone"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
