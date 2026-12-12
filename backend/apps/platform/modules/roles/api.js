// API module contract for roles. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "roles",
  "route": "/api/roles",
  "fields": [
    "name",
    "description",
    "members",
    "status"
  ],
  "required": [
    "name"
  ]
};
