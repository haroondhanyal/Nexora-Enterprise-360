// Separate screen for this local workflow or connection setup.
export const screen = {
  "id": "branches",
  "label": "Branches",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Branches",
    "description": "Maintain branches and assign team members. New records created by assigned members are scoped to their branch.",
    "add": "Add branche",
    "fields": [
      [
        "name",
        "Branch name"
      ],
      [
        "code",
        "Branch code"
      ],
      [
        "city",
        "City"
      ],
      [
        "country",
        "Country"
      ],
      [
        "status",
        "Status",
        "select",
        "Active|Inactive"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Branch"
    ],
    [
      "code",
      "Code"
    ],
    [
      "city",
      "City"
    ],
    [
      "country",
      "Country"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
