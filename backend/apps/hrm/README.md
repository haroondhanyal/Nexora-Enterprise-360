# Nexora HRM API modules

These per-module field contracts are loaded by the shared local API at startup. Routes retain stable `/api/<module-id>` names. Authentication, tenant scope, common validation and workflow checks are handled by `backend/server.js`.

| Module ID | Area | Route | Contract |
|---|---|---|---|
| `assets` | Assets | `/api/assets` | [`api.js`](./modules/assets/api.js) |
| `employees` | Employees | `/api/employees` | [`api.js`](./modules/employees/api.js) |
| `leave_requests` | Leave Requests | `/api/leave_requests` | [`api.js`](./modules/leave_requests/api.js) |
| `payroll` | Payroll | `/api/payroll` | [`api.js`](./modules/payroll/api.js) |
| `timesheets` | Timesheets | `/api/timesheets` | [`api.js`](./modules/timesheets/api.js) |
