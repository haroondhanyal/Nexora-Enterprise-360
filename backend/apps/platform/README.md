# Nexora Platform API modules

These per-module field contracts are loaded by the shared local API at startup. Routes retain stable `/api/<module-id>` names. Authentication, tenant scope, common validation and workflow checks are handled by `backend/server.js`.

| Module ID | Area | Route | Contract |
|---|---|---|---|
| `ai_providers` | AI provider setup | `/api/ai_providers` | [`api.js`](./modules/ai_providers/api.js) |
| `automations` | Automations | `/api/automations` | [`api.js`](./modules/automations/api.js) |
| `carrier_connections` | Carrier connections | `/api/carrier_connections` | [`api.js`](./modules/carrier_connections/api.js) |
| `email_channels` | Email delivery setup | `/api/email_channels` | [`api.js`](./modules/email_channels/api.js) |
| `integrations` | Integrations | `/api/integrations` | [`api.js`](./modules/integrations/api.js) |
| `payment_gateways` | Payment gateway setup | `/api/payment_gateways` | [`api.js`](./modules/payment_gateways/api.js) |
| `roles` | Roles & access | `/api/roles` | [`api.js`](./modules/roles/api.js) |
| `subscriptions` | Subscriptions | `/api/subscriptions` | [`api.js`](./modules/subscriptions/api.js) |
| `team` | Team directory | `/api/team` | [`api.js`](./modules/team/api.js) |
