// API module contract for integrations. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "integrations",
  "route": "/api/integrations",
  "fields": [
    'branchId',
    "name",
    "provider",
    "direction",
    "status",
    "lastSync"
  ],
  "required": [
    "name",
    "provider",
    "direction"
  ]
};
