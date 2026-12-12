// API module contract for timesheets. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "timesheets",
  "route": "/api/timesheets",
  "fields": [
    'branchId',
    "name",
    "employeeId",
    "projectId",
    "taskId",
    "workDate",
    "hours",
    "description",
    "status"
  ],
  "required": [
    "name",
    "employeeId",
    "projectId",
    "workDate",
    "hours"
  ]
};
