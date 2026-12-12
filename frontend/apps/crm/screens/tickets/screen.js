// UI screen definition for Support tickets. Rendered by shared table/form components.
export const screen = {
  "id": "tickets",
  "label": "Support tickets",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Support tickets",
    "description": "Assign customer tickets, track priorities and get reminders when an SLA deadline passes.",
    "add": "Create ticket",
    "fields": [
      [
        "name",
        "Ticket subject"
      ],
      [
        "customer",
        "Customer"
      ],
      [
        "priority",
        "Priority",
        "select",
        "Low|Normal|High|Urgent"
      ],
      [
        "owner",
        "Assigned to"
      ],
      [
        "slaDueAt",
        "SLA deadline",
        "datetime-local",
        "",
        true
      ],
      [
        "status",
        "Status",
        "select",
        "Open|In progress|Waiting|Resolved|Closed"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Subject"
    ],
    [
      "customer",
      "Customer"
    ],
    [
      "priority",
      "Priority"
    ],
    [
      "owner",
      "Assigned to"
    ],
    [
      "slaDueAt",
      "SLA deadline"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
