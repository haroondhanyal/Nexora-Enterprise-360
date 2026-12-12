// UI screen definition for Roles & access. Rendered by shared table/form components.
export const screen = {
  "id": "roles",
  "label": "Roles & access",
  "kind": "record",
  "renderer": "rolesScreen",
  "definition": {
    "title": "Roles & access",
    "description": "Set clear access roles for your organization.",
    "add": "Add role",
    "fields": [
      [
        "name",
        "Role name"
      ],
      [
        "description",
        "Description"
      ],
      [
        "members",
        "Members",
        "number"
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
      "Role"
    ],
    [
      "description",
      "Description"
    ],
    [
      "members",
      "Members"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
