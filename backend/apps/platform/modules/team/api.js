// API module contract for team. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "team",
  "route": "/api/team",
  "fields": [
    'branchId',
    "name",
    "email",
    "role",
    "status"
  ],
  "required": [
    "name"
  ]
};
