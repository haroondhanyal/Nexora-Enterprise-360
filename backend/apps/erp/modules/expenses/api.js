// API module contract for expenses. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "expenses",
  "route": "/api/expenses",
  "fields": [
    'branchId',
    "name",
    "projectId",
    "employeeId",
    "category",
    "amount",
    "expenseDate",
    "receiptReference",
    "status"
  ],
  "required": [
    "name",
    "category",
    "amount"
  ]
};
