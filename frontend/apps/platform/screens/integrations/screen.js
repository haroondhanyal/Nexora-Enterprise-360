// UI screen definition for Integrations. Rendered by shared table/form components.
export const screen = {
  "id": "integrations",
  "label": "Integrations",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Integration registry",
    "description": "Keep a local list of planned integrations. External services are not connected from this screen.",
    "add": "Add integration",
    "fields": [
      [
        "name",
        "Integration name"
      ],
      [
        "provider",
        "Provider"
      ],
      [
        "direction",
        "Data direction",
        "select",
        "Inbound|Outbound|Both"
      ],
      [
        "status",
        "Status",
        "select",
        "Planned|Configured|Paused"
      ],
      [
        "lastSync",
        "Last sync",
        "date"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Integration"
    ],
    [
      "provider",
      "Provider"
    ],
    [
      "direction",
      "Direction"
    ],
    [
      "status",
      "Status"
    ],
    [
      "lastSync",
      "Last sync"
    ]
  ]
};
