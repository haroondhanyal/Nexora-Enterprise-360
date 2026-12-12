// API module contract for leads. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "leads",
  "route": "/api/leads",
  "fields": [
    'branchId',
    "name",
    "email",
    "company",
    "source",
    "owner",
    "status"
  ],
  "required": [
    "name"
  ]
};
