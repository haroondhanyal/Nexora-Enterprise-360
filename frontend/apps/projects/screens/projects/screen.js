// UI screen definition for Projects. Rendered by shared table/form components.
export const screen = {
  "id": "projects",
  "label": "Projects",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Projects",
    "description": "Plan owners, budgets, dates and progress for organization work.",
    "add": "Create project",
    "fields": [
      [
        "name",
        "Project name"
      ],
      [
        "owner",
        "Project owner"
      ],
      [
        "team",
        "Project team"
      ],
      [
        "budget",
        "Budget",
        "number"
      ],
      [
        "startDate",
        "Start date",
        "date"
      ],
      [
        "deadline",
        "Deadline",
        "date"
      ],
      [
        "progress",
        "Progress %",
        "number"
      ],
      [
        "status",
        "Status",
        "select",
        "Planned|Active|On hold|Completed|Cancelled"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Project"
    ],
    [
      "owner",
      "Owner"
    ],
    [
      "team",
      "Team"
    ],
    [
      "budget",
      "Budget"
    ],
    [
      "deadline",
      "Deadline"
    ],
    [
      "progress",
      "Progress %"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
