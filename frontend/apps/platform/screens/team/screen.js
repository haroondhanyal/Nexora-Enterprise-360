// UI screen definition for Team directory. Rendered by shared table/form components.
export const screen = {
  "id": "team",
  "label": "Team directory",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Team directory",
    "description": "Invite teammates with a role-scoped, single-use link or manage existing access.",
    "add": "Invite teammate",
    "fields": [
      [
        "name",
        "Full name"
      ],
      [
        "email",
        "Work email",
        "email"
      ],
      [
        "role",
        "Role",
        "select",
        "Department Manager|Team Leader|Sales Representative|Marketing Manager|Accountant|Logistics Manager|Fleet Manager|Supply Chain Manager|Warehouse Manager|Project Manager|Finance Manager|HR Manager|Driver|Employee"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Name"
    ],
    [
      "email",
      "Email"
    ],
    [
      "role",
      "Role"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
