// API module contract for suppliers. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "suppliers",
  "route": "/api/suppliers",
  "fields": [
    'branchId',
    "name",
    "email",
    "phone",
    "taxId",
    "contact",
    "paymentTerms",
    "status"
  ],
  "required": [
    "name"
  ]
};
