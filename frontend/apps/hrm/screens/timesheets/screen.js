// UI screen definition for Timesheets. Rendered by shared table/form components.
export const screen = {
  "id": "timesheets",
  "label": "Timesheets",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Timesheets",
    "description": "Record hours against employees, projects and tasks for review.",
    "add": "Add timesheet",
    "fields": [
      [
        "name",
        "Entry title"
      ],
      [
        "employeeId",
        "Employee",
        "relation",
        "employees"
      ],
      [
        "projectId",
        "Project",
        "relation",
        "projects"
      ],
      [
        "taskId",
        "Task",
        "relation",
        "tasks"
      ],
      [
        "workDate",
        "Work date",
        "date"
      ],
      [
        "hours",
        "Hours",
        "number"
      ],
      [
        "description",
        "Work description"
      ],
      [
        "status",
        "Status",
        "select",
        "Draft|Submitted|Approved|Rejected"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Entry"
    ],
    [
      "employeeId",
      "Employee"
    ],
    [
      "projectId",
      "Project"
    ],
    [
      "taskId",
      "Task"
    ],
    [
      "workDate",
      "Date"
    ],
    [
      "hours",
      "Hours"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
