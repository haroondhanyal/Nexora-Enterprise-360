
This folder contains the Nexora HRM user interface. Each screen owns its UI definition and optional custom renderer; the shared shell registers screens through `frontend/screens/index.js`.

| Module ID | Screen | UI files | API contract |
|---|---|---|---|
| `assets` | [Assets](./screens/assets/) | [`screen.js`](./screens/assets/screen.js) | [`api.js`](../../../backend/apps/hrm/modules/assets/api.js) |
| `employees` | [Employees](./screens/employees/) | [`screen.js`](./screens/employees/screen.js) | [`api.js`](../../../backend/apps/hrm/modules/employees/api.js) |
| `leave_requests` | [Leave requests](./screens/leave_requests/) | [`screen.js`](./screens/leave_requests/screen.js) | [`api.js`](../../../backend/apps/hrm/modules/leave_requests/api.js) |
| `payroll` | [Payroll](./screens/payroll/) | [`screen.js`](./screens/payroll/screen.js) | [`api.js`](../../../backend/apps/hrm/modules/payroll/api.js) |
| `timesheets` | [Timesheets](./screens/timesheets/) | [`screen.js`](./screens/timesheets/screen.js) | [`api.js`](../../../backend/apps/hrm/modules/timesheets/api.js) |

Open a screen from the sidebar when the signed-in role has access.
