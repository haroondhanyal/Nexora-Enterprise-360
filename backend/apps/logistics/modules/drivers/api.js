// API module contract for drivers. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "drivers",
  "route": "/api/drivers",
  "fields": [
    'branchId',
    "name",
    "email",
    "licenseNumber",
    "licenseExpiry",
    "phone",
    "status"
  ],
  "required": [
    "name",
    "licenseNumber",
    "licenseExpiry"
  ]
};
