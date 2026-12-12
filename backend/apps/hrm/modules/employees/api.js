// API module contract for employees. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "employees",
  "route": "/api/employees",
  "fields": [
    'branchId',
    "name",
    "email",
    "department",
    "jobTitle",
    "manager",
    "startDate",
    "salary",
    "status"
  ],
  "required": [
    "name",
    "email"
  ]
};
