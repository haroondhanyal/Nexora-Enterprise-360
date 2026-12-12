// API module contract for freight. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "freight",
  "route": "/api/freight",
  "fields": [
    'branchId',
    "name",
    "shipmentId",
    "direction",
    "mode",
    "containerNumber",
    "status"
  ],
  "required": [
    "name",
    "shipmentId",
    "direction",
    "mode"
  ]
};
