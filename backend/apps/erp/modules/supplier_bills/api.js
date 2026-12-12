// Local module contract; tenant-scoped CRUD is handled by the shared router.
module.exports = {
  "name": "supplier_bills",
  "route": "/api/supplier_bills",
  "fields": [
    'branchId',
    "name",
    "supplierId",
    "billDate",
    "dueDate",
    "amount",
    "paidAmount",
    "status"
  ],
  "required": [
    "name",
    "supplierId",
    "amount",
    "billDate"
  ]
};
