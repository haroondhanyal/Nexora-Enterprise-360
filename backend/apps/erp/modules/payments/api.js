// API module contract for payments. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "payments",
  "route": "/api/payments",
  "fields": [
    'branchId',
    "name",
    "invoiceId",
    "amount",
    "paymentDate",
    "method",
    "reference",
    "status"
  ],
  "required": [
    "name",
    "invoiceId",
    "amount"
  ]
};
