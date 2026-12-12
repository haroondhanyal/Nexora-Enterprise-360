
This folder contains the Nexora ERP user interface. Each screen owns its UI definition and optional custom renderer; the shared shell registers screens through `frontend/screens/index.js`.

| Module ID | Screen | UI files | API contract |
|---|---|---|---|
| `accounts` | [Accounts](./screens/accounts/) | [`screen.js`](./screens/accounts/screen.js) | [`api.js`](../../../backend/apps/erp/modules/accounts/api.js) |
| `approval_policies` | [Approval policies](./screens/approval_policies/) | [`screen.js`](./screens/approval_policies/screen.js) | [`api.js`](../../../backend/apps/erp/modules/approval_policies/api.js) |
| `approval_requests` | [Approval Requests](./screens/approval_requests/) | [`screen.js`](./screens/approval_requests/screen.js) | [`api.js`](../../../backend/apps/erp/modules/approval_requests/api.js) |
| `bank_accounts` | [Bank Accounts](./screens/bank_accounts/) | [`screen.js`](./screens/bank_accounts/screen.js) | [`api.js`](../../../backend/apps/erp/modules/bank_accounts/api.js) |
| `bank_transactions` | [Bank Transactions](./screens/bank_transactions/) | [`screen.js`](./screens/bank_transactions/screen.js) | [`api.js`](../../../backend/apps/erp/modules/bank_transactions/api.js) |
| `branches` | [Branches](./screens/branches/) | [`screen.js`](./screens/branches/screen.js) | [`api.js`](../../../backend/apps/erp/modules/branches/api.js) |
| `expenses` | [Expenses](./screens/expenses/) | [`screen.js`](./screens/expenses/screen.js) | [`api.js`](../../../backend/apps/erp/modules/expenses/api.js) |
| `financial_report` | [Financial Report](./screens/financial_report/) | [`screen.js`](./screens/financial_report/screen.js) | Custom/local |
| `invoices` | [Invoices](./screens/invoices/) | [`screen.js`](./screens/invoices/screen.js) | [`api.js`](../../../backend/apps/erp/modules/invoices/api.js) |
| `journal_entries` | [Journal Entries](./screens/journal_entries/) | [`screen.js`](./screens/journal_entries/screen.js) | [`api.js`](../../../backend/apps/erp/modules/journal_entries/api.js) |
| `payments` | [Payments](./screens/payments/) | [`screen.js`](./screens/payments/screen.js) | [`api.js`](../../../backend/apps/erp/modules/payments/api.js) |
| `supplier_bill_payments` | [Supplier Bill Payments](./screens/supplier_bill_payments/) | [`screen.js`](./screens/supplier_bill_payments/screen.js) | [`api.js`](../../../backend/apps/erp/modules/supplier_bill_payments/api.js) |
| `supplier_bills` | [Supplier Bills](./screens/supplier_bills/) | [`screen.js`](./screens/supplier_bills/screen.js) | [`api.js`](../../../backend/apps/erp/modules/supplier_bills/api.js) |

Open a screen from the sidebar when the signed-in role has access.
