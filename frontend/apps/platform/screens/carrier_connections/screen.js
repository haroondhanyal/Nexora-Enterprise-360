// Separate screen for this local workflow or connection setup.
export const screen = {
  "id": "carrier_connections",
  "label": "Carrier connections",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Carrier connections",
    "description": "Save carrier API setup metadata. No carrier network calls are made in this local build.",
    "add": "Add carrier connection",
    "fields": [
      [
        "name",
        "Connection name"
      ],
      [
        "provider",
        "Carrier"
      ],
      [
        "trackingBaseUrl",
        "Tracking base URL"
      ],
      [
        "apiEnvKey",
        "Secret environment variable name"
      ],
      [
        "supportedModes",
        "Supported modes"
      ],
      [
        "status",
        "Status",
        "select",
        "Needs setup|Configuration saved|Paused"
      ],
      [
        "notes",
        "Setup notes"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Connection"
    ],
    [
      "provider",
      "Carrier"
    ],
    [
      "supportedModes",
      "Modes"
    ],
    [
      "apiEnvKey",
      "Secret key name"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
