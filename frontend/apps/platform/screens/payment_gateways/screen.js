// Separate screen for this local workflow or connection setup.
export const screen = {
  "id": "payment_gateways",
  "label": "Payment gateway setup",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Payment gateway setup",
    "description": "Save local gateway setup metadata. This build does not charge cards or create subscriptions.",
    "add": "Add payment gateway setup",
    "fields": [
      [
        "name",
        "Gateway connection"
      ],
      [
        "provider",
        "Provider"
      ],
      [
        "currency",
        "Currency"
      ],
      [
        "secretEnvKey",
        "Secret environment variable name"
      ],
      [
        "webhookEnvKey",
        "Webhook secret variable name"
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
      "Gateway"
    ],
    [
      "currency",
      "Currency"
    ],
    [
      "secretEnvKey",
      "Secret key name"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
