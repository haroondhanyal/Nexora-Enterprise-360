// API module contract for tickets. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "tickets",
  "route": "/api/tickets",
  "fields": [
    'branchId',
    "name",
    "customer",
    "priority",
    "owner",
    "slaDueAt",
    "status"
  ],
  "required": [
    "name"
  ]
};
