// UI screen definition for Opportunities. Rendered by shared table/form components.
export const screen = {
  "id": "opportunities",
  "label": "Opportunities",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Opportunities",
    "description": "Track deal value and progress through your sales pipeline.",
    "add": "Add opportunity",
    "fields": [
      [
        "name",
        "Opportunity name"
      ],
      [
        "customer",
        "Customer"
      ],
      [
        "value",
        "Value",
        "number"
      ],
      [
        "stage",
        "Sales stage",
        "select",
        "Qualification|Discovery|Proposal|Negotiation|Won|Lost"
      ],
      [
        "owner",
        "Owner"
      ],
      [
        "status",
        "Status",
        "select",
        "Open|Won|Lost"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Opportunity"
    ],
    [
      "customer",
      "Customer"
    ],
    [
      "value",
      "Value"
    ],
    [
      "stage",
      "Stage"
    ],
    [
      "owner",
      "Owner"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
