// UI screen definition for Task comments.
export const screen = {
  "id": "task_comments",
  "label": "Task comments",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Task comments",
    "description": "Keep internal discussion attached to project tasks.",
    "add": "Add task comment",
    "fields": [
      [
        "taskId",
        "Task",
        "relation",
        "tasks"
      ],
      [
        "comment",
        "Comment"
      ],
      [
        "visibility",
        "Visibility",
        "select",
        "Internal|Team"
      ]
    ]
  },
  "columns": [
    [
      "taskId",
      "Task"
    ],
    [
      "comment",
      "Comment"
    ],
    [
      "author",
      "Author"
    ],
    [
      "visibility",
      "Visibility"
    ],
    [
      "createdAt",
      "Added"
    ]
  ]
};
