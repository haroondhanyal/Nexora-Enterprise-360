# Nexora CRM API modules

These per-module field contracts are loaded by the shared local API at startup. Routes retain stable `/api/<module-id>` names. Authentication, tenant scope, common validation and workflow checks are handled by `backend/server.js`.

| Module ID | Area | Route | Contract |
|---|---|---|---|
| `campaigns` | Marketing campaigns | `/api/campaigns` | [`api.js`](./modules/campaigns/api.js) |
| `contracts` | Contracts | `/api/contracts` | [`api.js`](./modules/contracts/api.js) |
| `customers` | Customers | `/api/customers` | [`api.js`](./modules/customers/api.js) |
| `leads` | Leads | `/api/leads` | [`api.js`](./modules/leads/api.js) |
| `opportunities` | Opportunities | `/api/opportunities` | [`api.js`](./modules/opportunities/api.js) |
| `quotations` | Quotations | `/api/quotations` | [`api.js`](./modules/quotations/api.js) |
| `segments` | Customer segments | `/api/segments` | [`api.js`](./modules/segments/api.js) |
| `ticket_comments` | Ticket comments | `/api/ticket_comments` | [`api.js`](./modules/ticket_comments/api.js) |
| `tickets` | Support tickets | `/api/tickets` | [`api.js`](./modules/tickets/api.js) |
