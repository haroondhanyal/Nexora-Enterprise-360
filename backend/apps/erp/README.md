# Nexora ERP API modules

These per-module field contracts are loaded by the shared local API at startup. Routes retain stable `/api/<module-id>` names. Authentication, tenant scope, common validation and workflow checks are handled by `backend/server.js`.

| Module ID | Area | Route | Contract |
|---|---|---|---|
| `accounts` | Accounts | `/api/accounts` | [`api.js`](./modules/accounts/api.js) |
| `approval_policies` | Approval Policies | `/api/approval_policies` | [`api.js`](./modules/approval_policies/api.js) |
| `approval_requests` | Approval Requests | `/api/approval_requests` | [`api.js`](./modules/approval_requests/api.js) |
| `bank_accounts` | Bank Accounts | `/api/bank_accounts` | [`api.js`](./modules/bank_accounts/api.js) |
| `bank_transactions` | Bank Transactions | `/api/bank_transactions` | [`api.js`](./modules/bank_transactions/api.js) |
| `branches` | Branches | `/api/branches` | [`api.js`](./modules/branches/api.js) |
| `expenses` | Expenses | `/api/expenses` | [`api.js`](./modules/expenses/api.js) |
| `invoices` | Invoices | `/api/invoices` | [`api.js`](./modules/invoices/api.js) |
| `journal_entries` | Journal Entries | `/api/journal_entries` | [`api.js`](./modules/journal_entries/api.js) |
| `payments` | Payments | `/api/payments` | [`api.js`](./modules/payments/api.js) |
| `supplier_bill_payments` | Supplier Bill Payments | `/api/supplier_bill_payments` | [`api.js`](./modules/supplier_bill_payments/api.js) |
| `supplier_bills` | Supplier Bills | `/api/supplier_bills` | [`api.js`](./modules/supplier_bills/api.js) |
