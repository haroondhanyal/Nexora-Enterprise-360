// API module contract for maintenance. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "maintenance",
  "route": "/api/maintenance",
  "fields": [
    "name",
    "vehicleId",
    "serviceType",
    "serviceDate",
    "cost",
    "notes",
    "status"
  ],
  "required": [
    "name",
    "vehicleId",
    "serviceType",
    "serviceDate"
  ]
};
