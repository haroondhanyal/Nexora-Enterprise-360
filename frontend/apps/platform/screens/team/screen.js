// UI screen definition for Team directory. Rendered by shared table/form components.
export const screen = {
  "id": "team",
  "label": "Team directory",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Team directory",
    "description": "Invite teammates with a role-scoped, single-use link; optionally assign them to a data-isolated branch.",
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
      ],
      [
        "branchId",
        "Assigned branch (optional)",
        "relation",
        "branches",
        true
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
      "branchId",
      "Branch"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
