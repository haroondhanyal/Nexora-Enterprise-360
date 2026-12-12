// Separate screen for this local workflow or connection setup.
export const screen = {
  "id": "email_channels",
  "label": "Email delivery setup",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Email delivery setup",
    "description": "Save provider metadata and environment-variable names; this local build does not send email.",
    "add": "Add email delivery setup",
    "fields": [
      [
        "name",
        "Channel name"
      ],
      [
        "provider",
        "Provider"
      ],
      [
        "senderEmail",
        "Sender email"
      ],
      [
        "smtpEnvKey",
        "Secret environment variable name"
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
      "Channel"
    ],
    [
      "provider",
      "Provider"
    ],
    [
      "senderEmail",
      "Sender"
    ],
    [
      "smtpEnvKey",
      "Secret key name"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
