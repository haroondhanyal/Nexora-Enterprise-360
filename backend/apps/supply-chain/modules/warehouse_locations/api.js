// API module contract for warehouse_locations. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "warehouse_locations",
  "route": "/api/warehouse_locations",
  "fields": [
    'branchId',
    "name",
    "warehouseId",
    "zone",
    "aisle",
    "shelf",
    "bin",
    "capacity",
    "status"
  ],
  "required": [
    "name",
    "warehouseId"
  ]
};
