// API module contract for opportunities. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "opportunities",
  "route": "/api/opportunities",
  "fields": [
    "name",
    "customer",
    "value",
    "stage",
    "owner",
    "status"
  ],
  "required": [
    "name"
  ]
};
