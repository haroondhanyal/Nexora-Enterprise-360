// UI screen definition for Tasks. Rendered by shared table/form components.
export const screen = {
  "id": "tasks",
  "label": "Tasks",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Tasks",
    "description": "Assign project work, link subtasks and prerequisites, and schedule repeat tasks.",
    "add": "Create task",
    "fields": [
      [
        "name",
        "Task name"
      ],
      [
        "projectId",
        "Project",
        "relation",
        "projects"
      ],
      [
        "assignee",
        "Assigned to"
      ],
      [
        "priority",
        "Priority",
        "select",
        "Low|Normal|High|Urgent"
      ],
      [
        "dueDate",
        "Due date",
        "date"
      ],
      [
        "parentTaskId",
        "Parent task (optional)",
        "relation",
        "tasks",
        true
      ],
      [
        "dependsOnTaskId",
        "Prerequisite task (optional)",
        "relation",
        "tasks",
        true
      ],
      [
        "recurrence",
        "Repeat",
        "select",
        "Never|Weekly|Monthly"
      ],
      [
        "status",
        "Status",
        "select",
        "Todo|In progress|Blocked|Done|Cancelled"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Task"
    ],
    [
      "projectId",
      "Project"
    ],
    [
      "assignee",
      "Assignee"
    ],
    [
      "parentTaskId",
      "Parent task"
    ],
    [
      "dependsOnTaskId",
      "Prerequisite"
    ],
    [
      "priority",
      "Priority"
    ],
    [
      "dueDate",
      "Due"
    ],
    [
      "status",
      "Status"
    ],
    [
      "recurrence",
      "Repeat"
    ]
  ]
};
