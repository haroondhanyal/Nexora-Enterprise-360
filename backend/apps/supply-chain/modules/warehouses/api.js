// API module contract for warehouses. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "warehouses",
  "route": "/api/warehouses",
  "fields": [
    'branchId',
    "name",
    "code",
    "address",
    "capacity",
    "manager",
    "status"
  ],
  "required": [
    "name",
    "code"
  ]
};
