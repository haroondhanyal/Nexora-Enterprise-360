// UI screen definition for Employees. Rendered by shared table/form components.
export const screen = {
  "id": "employees",
  "label": "Employees",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Employees",
    "description": "Maintain local employee, department and compensation records.",
    "add": "Add employee",
    "fields": [
      [
        "name",
        "Employee name"
      ],
      [
        "email",
        "Work email",
        "email"
      ],
      [
        "department",
        "Department"
      ],
      [
        "jobTitle",
        "Job title"
      ],
      [
        "manager",
        "Manager"
      ],
      [
        "startDate",
        "Start date",
        "date"
      ],
      [
        "salary",
        "Annual salary",
        "number"
      ],
      [
        "status",
        "Status",
        "select",
        "Active|On leave|Inactive"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Employee"
    ],
    [
      "email",
      "Email"
    ],
    [
      "department",
      "Department"
    ],
    [
      "jobTitle",
      "Job title"
    ],
    [
      "manager",
      "Manager"
    ],
    [
      "startDate",
      "Started"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
