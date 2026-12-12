// API module contract for fleet. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "fleet",
  "route": "/api/fleet",
  "fields": [
    'branchId',
    "name",
    "registration",
    "vehicleType",
    "capacity",
    "status"
  ],
  "required": [
    "name",
    "registration",
    "vehicleType"
  ]
};
