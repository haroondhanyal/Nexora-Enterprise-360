// API module contract for assets. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "assets",
  "route": "/api/assets",
  "fields": [
    'branchId',
    "name",
    "category",
    "serialNumber",
    "assignedTo",
    "purchaseDate",
    "value",
    "condition",
    "status"
  ],
  "required": [
    "name",
    "category"
  ]
};
