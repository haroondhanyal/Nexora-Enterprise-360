// Local module contract; tenant-scoped CRUD is handled by the shared router.
module.exports = {
  "name": "supplier_bill_payments",
  "route": "/api/supplier_bill_payments",
  "fields": [
    'branchId',
    "name",
    "supplierBillId",
    "paidDate",
    "amount",
    "method",
    "reference"
  ],
  "required": [
    "name",
    "supplierBillId",
    "paidDate",
    "amount",
    "method"
  ]
};
