// API module contract for task_comments; shared tenant-safe router owns persistence and workflows.
module.exports = {
  "name": "task_comments",
  "route": "/api/task_comments",
  "fields": [
    "taskId",
    "comment",
    "visibility"
  ],
  "required": [
    "taskId",
    "comment"
  ]
};
