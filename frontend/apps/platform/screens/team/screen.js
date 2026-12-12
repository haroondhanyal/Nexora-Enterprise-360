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
        "Organization Owner|Organization Admin|Department Manager|Team Leader|Sales Representative|Sales Manager|Customer Support Agent|Marketing Manager|Accountant|Finance Manager|Payroll Specialist|Accounts Payable Specialist|Accounts Receivable Specialist|Logistics Manager|Fleet Manager|Driver|Dispatch Coordinator|Fleet Technician|Delivery Coordinator|Supply Chain Manager|Warehouse Manager|Procurement Manager|Purchasing Agent|Inventory Controller|Project Manager|Project Coordinator|HR Manager|HR Specialist|Recruiter|Employee"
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
      "department",
      "Department"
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
