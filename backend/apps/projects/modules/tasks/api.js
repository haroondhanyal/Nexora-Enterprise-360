// API module contract for tasks. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "tasks",
  "route": "/api/tasks",
  "fields": [
    'branchId',
    "name",
    "projectId",
    "assignee",
    "priority",
    "dueDate",
    "parentTaskId",
    "dependsOnTaskId",
    "recurrence",
    "status"
  ],
  "required": [
    "name",
    "projectId"
  ]
};
