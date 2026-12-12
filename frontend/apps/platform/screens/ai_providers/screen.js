// Separate screen for this local workflow or connection setup.
export const screen = {
  "id": "ai_providers",
  "label": "AI provider setup",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "AI provider setup",
    "description": "Store model endpoint and secret variable names. AI requests remain disabled until an adapter is configured.",
    "add": "Add ai provider setup",
    "fields": [
      [
        "name",
        "Provider connection"
      ],
      [
        "provider",
        "Provider"
      ],
      [
        "model",
        "Model"
      ],
      [
        "endpoint",
        "Endpoint"
      ],
      [
        "apiEnvKey",
        "Secret environment variable name"
      ],
      [
        "status",
        "Status",
        "select",
        "Needs setup|Configuration saved|Paused"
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
      "Provider"
    ],
    [
      "model",
      "Model"
    ],
    [
      "endpoint",
      "Endpoint"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
