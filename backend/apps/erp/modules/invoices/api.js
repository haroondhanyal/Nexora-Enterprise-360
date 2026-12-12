// API module contract for invoices. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "invoices",
  "route": "/api/invoices",
  "fields": [
    'branchId',
    "name",
    "customerId",
    "shipmentId",
    "amount",
    "issueDate",
    "dueDate",
    "status"
  ],
  "required": [
    "name",
    "customerId",
    "amount"
  ]
};
