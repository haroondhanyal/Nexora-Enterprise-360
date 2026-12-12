// API module contract for payroll. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "payroll",
  "route": "/api/payroll",
  "fields": [
    "name",
    "employeeId",
    "period",
    "basePay",
    "deductions",
    "status"
  ],
  "required": [
    "name",
    "employeeId",
    "period",
    "basePay"
  ]
};
