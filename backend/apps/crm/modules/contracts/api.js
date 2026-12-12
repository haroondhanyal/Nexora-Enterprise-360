// API module contract for contracts. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "contracts",
  "route": "/api/contracts",
  "fields": [
    'branchId',
    "name",
    "customer",
    "startDate",
    "endDate",
    "owner",
    "status"
  ],
  "required": [
    "name"
  ]
};
