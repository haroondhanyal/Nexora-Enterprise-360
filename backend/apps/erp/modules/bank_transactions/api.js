// Local module contract; tenant-scoped CRUD is handled by the shared router.
module.exports = {
  "name": "bank_transactions",
  "route": "/api/bank_transactions",
  "fields": [
    "name",
    "bankAccountId",
    "transactionDate",
    "description",
    "amount",
    "direction",
    "paymentModule",
    "paymentId",
    "status"
  ],
  "required": [
    "name",
    "bankAccountId",
    "transactionDate",
    "amount",
    "direction"
  ]
};
