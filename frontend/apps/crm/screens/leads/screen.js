// UI screen definition for Leads. Rendered by shared table/form components.
export const screen = {
  "id": "leads",
  "label": "Leads",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Leads",
    "description": "Capture prospects and move qualified people into your customer list.",
    "add": "Add lead",
    "fields": [
      [
        "name",
        "Lead name"
      ],
      [
        "email",
        "Email",
        "email"
      ],
      [
        "company",
        "Company"
      ],
      [
        "source",
        "Lead source",
        "select",
        "Website|Referral|Campaign|Other"
      ],
      [
        "owner",
        "Assigned to"
      ],
      [
        "status",
        "Status",
        "select",
        "New|Contacted|Qualified|Unqualified|Converted"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Lead"
    ],
    [
      "email",
      "Email"
    ],
    [
      "source",
      "Source"
    ],
    [
      "owner",
      "Owner"
    ],
    [
      "leadScore",
      "Score"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
