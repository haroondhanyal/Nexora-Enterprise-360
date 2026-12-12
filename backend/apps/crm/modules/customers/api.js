// API module contract for customers. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "customers",
  "route": "/api/customers",
  "fields": [
    'branchId',
    "name",
    "email",
    "company",
    "phone",
    "owner",
    "status"
  ],
  "required": [
    "name"
  ]
};
