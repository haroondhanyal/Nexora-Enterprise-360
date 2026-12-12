# Nexora Platform

This folder contains the Nexora Platform user interface. Each screen owns its UI definition and optional custom renderer; the shared shell registers screens through `frontend/screens/index.js`.

| Module ID | Screen | UI files | API contract |
|---|---|---|---|
| `ai_providers` | [AI provider setup](./screens/ai_providers/) | [`screen.js`](./screens/ai_providers/screen.js) | [`api.js`](../../../backend/apps/platform/modules/ai_providers/api.js) |
| `automations` | [Automations](./screens/automations/) | [`screen.js`](./screens/automations/screen.js) | [`api.js`](../../../backend/apps/platform/modules/automations/api.js) |
| `carrier_connections` | [Carrier connections](./screens/carrier_connections/) | [`screen.js`](./screens/carrier_connections/screen.js) | [`api.js`](../../../backend/apps/platform/modules/carrier_connections/api.js) |
| `email_channels` | [Email delivery setup](./screens/email_channels/) | [`screen.js`](./screens/email_channels/screen.js) | [`api.js`](../../../backend/apps/platform/modules/email_channels/api.js) |
| `integrations` | [Integrations](./screens/integrations/) | [`screen.js`](./screens/integrations/screen.js) | [`api.js`](../../../backend/apps/platform/modules/integrations/api.js) |
| `payment_gateways` | [Payment gateway setup](./screens/payment_gateways/) | [`screen.js`](./screens/payment_gateways/screen.js) | [`api.js`](../../../backend/apps/platform/modules/payment_gateways/api.js) |
| `roles` | [Roles & access](./screens/roles/) | [`screen.js`](./screens/roles/screen.js) | [`api.js`](../../../backend/apps/platform/modules/roles/api.js) |
| `subscriptions` | [Subscriptions](./screens/subscriptions/) | [`screen.js`](./screens/subscriptions/screen.js) | [`api.js`](../../../backend/apps/platform/modules/subscriptions/api.js) |
| `team` | [Team directory](./screens/team/) | [`screen.js`](./screens/team/screen.js) | [`api.js`](../../../backend/apps/platform/modules/team/api.js) |
| `activity` | [Activity](./screens/activity/) | [`screen.js`](./screens/activity/screen.js) | Custom/local |
| `ai_center` | [Business insights](./screens/ai_center/) | [`screen.js`](./screens/ai_center/screen.js) | Custom/local |
| `analytics` | [Analytics](./screens/analytics/) | [`screen.js`](./screens/analytics/screen.js) | Custom/local |
| `audit` | [Audit log](./screens/audit/) | [`screen.js`](./screens/audit/screen.js) | Custom/local |
| `dashboard` | [Overview](./screens/dashboard/) | [`screen.js`](./screens/dashboard/screen.js) | Custom/local |
| `documents` | [Documents](./screens/documents/) | [`screen.js`](./screens/documents/screen.js) | Custom/local |
| `notifications` | [Notifications](./screens/notifications/) | [`screen.js`](./screens/notifications/screen.js) | Custom/local |
| `organization` | [Organization](./screens/organization/) | [`screen.js`](./screens/organization/screen.js) | Custom/local |
| `reports` | [Reports](./screens/reports/) | [`screen.js`](./screens/reports/screen.js) | Custom/local |

Open a screen from the sidebar when the signed-in role has access.
