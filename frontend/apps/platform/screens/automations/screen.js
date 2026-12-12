// UI screen definition for Automations. Rendered by shared table/form components.
export const screen = {
  "id": "automations",
  "label": "Automations",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Automation rules",
    "description": "Active rules can record a matched event in the audit log. External notifications and scheduled actions are not available.",
    "add": "Add rule",
    "fields": [
      [
        "name",
        "Rule name"
      ],
      [
        "triggerEvent",
        "Trigger event",
        "select",
        "record.created|record.updated|record.deleted|lead.converted|shipment.created|invoice.created"
      ],
      [
        "moduleFilter",
        "Module filter"
      ],
      [
        "action",
        "Action",
        "select",
        "Write audit event"
      ],
      [
        "status",
        "Status",
        "select",
        "Active|Paused"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Rule"
    ],
    [
      "triggerEvent",
      "Trigger"
    ],
    [
      "moduleFilter",
      "Module"
    ],
    [
      "action",
      "Action"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
