// API module contract for trips. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "trips",
  "route": "/api/trips",
  "fields": [
    'branchId',
    "name",
    "shipmentId",
    "vehicleId",
    "driverId",
    "scheduledDate",
    "origin",
    "destination",
    "status"
  ],
  "required": [
    "name",
    "shipmentId",
    "vehicleId",
    "driverId",
    "scheduledDate",
    "origin",
    "destination"
  ]
};
