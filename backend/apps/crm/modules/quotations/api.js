// API module contract for quotations. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "quotations",
  "route": "/api/quotations",
  "fields": [
    'branchId',
    "name",
    "customer",
    "amount",
    "validUntil",
    "status"
  ],
  "required": [
    "name"
  ]
};
