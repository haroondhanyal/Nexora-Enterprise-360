// UI screen definition for Subscriptions. Rendered by shared table/form components.
export const screen = {
  "id": "subscriptions",
  "label": "Subscriptions",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Subscriptions",
    "description": "Track a local plan and renewal date. No payment gateway or recurring billing is connected.",
    "add": "Add subscription",
    "fields": [
      [
        "name",
        "Subscription name"
      ],
      [
        "plan",
        "Plan"
      ],
      [
        "billingCycle",
        "Billing cycle",
        "select",
        "Monthly|Annual"
      ],
      [
        "seatLimit",
        "Seat limit",
        "number"
      ],
      [
        "renewalDate",
        "Renewal date",
        "date"
      ],
      [
        "status",
        "Status",
        "select",
        "Trial|Active|Past due|Cancelled"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Subscription"
    ],
    [
      "plan",
      "Plan"
    ],
    [
      "billingCycle",
      "Cycle"
    ],
    [
      "seatLimit",
      "Seats"
    ],
    [
      "renewalDate",
      "Renewal"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
