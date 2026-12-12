// Local module contract; tenant-scoped CRUD is handled by the shared router.
module.exports = {
  "name": "bank_accounts",
  "route": "/api/bank_accounts",
  "fields": [
    'branchId',
    "name",
    "accountNumberLast4",
    "currency",
    "openingBalance",
    "status"
  ],
  "required": [
    "name",
    "currency"
  ]
};
