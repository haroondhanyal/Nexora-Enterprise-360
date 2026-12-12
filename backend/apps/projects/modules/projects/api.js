// API module contract for projects. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "projects",
  "route": "/api/projects",
  "fields": [
    'branchId',
    "name",
    "owner",
    "team",
    "budget",
    "startDate",
    "deadline",
    "progress",
    "status"
  ],
  "required": [
    "name"
  ]
};
