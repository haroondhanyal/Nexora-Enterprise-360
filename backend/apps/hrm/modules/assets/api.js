// API module contract for assets. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "assets",
  "route": "/api/assets",
  "fields": [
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
