# Nexora CRM

This folder contains the Nexora CRM user interface. Each screen owns its UI definition and optional custom renderer; the shared shell registers screens through `frontend/screens/index.js`.

| Module ID | Screen | UI files | API contract |
|---|---|---|---|
| `campaigns` | [Marketing campaigns](./screens/campaigns/) | [`screen.js`](./screens/campaigns/screen.js) | [`api.js`](../../../backend/apps/crm/modules/campaigns/api.js) |
| `contracts` | [Contracts](./screens/contracts/) | [`screen.js`](./screens/contracts/screen.js) | [`api.js`](../../../backend/apps/crm/modules/contracts/api.js) |
| `customers` | [Customers](./screens/customers/) | [`screen.js`](./screens/customers/screen.js) | [`api.js`](../../../backend/apps/crm/modules/customers/api.js) |
| `leads` | [Leads](./screens/leads/) | [`screen.js`](./screens/leads/screen.js) | [`api.js`](../../../backend/apps/crm/modules/leads/api.js) |
| `opportunities` | [Opportunities](./screens/opportunities/) | [`screen.js`](./screens/opportunities/screen.js) | [`api.js`](../../../backend/apps/crm/modules/opportunities/api.js) |
| `quotations` | [Quotations](./screens/quotations/) | [`screen.js`](./screens/quotations/screen.js) | [`api.js`](../../../backend/apps/crm/modules/quotations/api.js) |
| `segments` | [Customer segments](./screens/segments/) | [`screen.js`](./screens/segments/screen.js) | [`api.js`](../../../backend/apps/crm/modules/segments/api.js) |
| `ticket_comments` | [Ticket comments](./screens/ticket_comments/) | [`screen.js`](./screens/ticket_comments/screen.js) | [`api.js`](../../../backend/apps/crm/modules/ticket_comments/api.js) |
| `tickets` | [Support tickets](./screens/tickets/) | [`screen.js`](./screens/tickets/screen.js) | [`api.js`](../../../backend/apps/crm/modules/tickets/api.js) |


Open a screen from the sidebar when the signed-in role has access.
