
This folder contains the Nexora Platform user interface. Each screen owns its UI definition and optional custom renderer; the shared shell registers screens through `frontend/screens/index.js`.

| Module ID | Screen | UI files | API contract |
|---|---|---|---|
| `activity` | [Activity](./screens/activity/) | [`screen.js`](./screens/activity/screen.js) | Custom/local |
| `ai_center` | [Ai Center](./screens/ai_center/) | [`screen.js`](./screens/ai_center/screen.js) | Custom/local |
| `ai_providers` | [Ai Providers](./screens/ai_providers/) | [`screen.js`](./screens/ai_providers/screen.js) | [`api.js`](../../../backend/apps/platform/modules/ai_providers/api.js) |
| `analytics` | [Analytics](./screens/analytics/) | [`screen.js`](./screens/analytics/screen.js) | Custom/local |
| `audit` | [Audit](./screens/audit/) | [`screen.js`](./screens/audit/screen.js) | Custom/local |
| `automations` | [Automations](./screens/automations/) | [`screen.js`](./screens/automations/screen.js) | [`api.js`](../../../backend/apps/platform/modules/automations/api.js) |
| `carrier_connections` | [Carrier Connections](./screens/carrier_connections/) | [`screen.js`](./screens/carrier_connections/screen.js) | [`api.js`](../../../backend/apps/platform/modules/carrier_connections/api.js) |
| `dashboard` | [Dashboard](./screens/dashboard/) | [`screen.js`](./screens/dashboard/screen.js) | Custom/local |
| `documents` | [Documents](./screens/documents/) | [`screen.js`](./screens/documents/screen.js) | Custom/local |
| `email_channels` | [Email Channels](./screens/email_channels/) | [`screen.js`](./screens/email_channels/screen.js) | [`api.js`](../../../backend/apps/platform/modules/email_channels/api.js) |
| `integrations` | [Integrations](./screens/integrations/) | [`screen.js`](./screens/integrations/screen.js) | [`api.js`](../../../backend/apps/platform/modules/integrations/api.js) |
| `notifications` | [Notifications](./screens/notifications/) | [`screen.js`](./screens/notifications/screen.js) | Custom/local |
| `organization` | [Organization](./screens/organization/) | [`screen.js`](./screens/organization/screen.js) | Custom/local |
| `payment_gateways` | [Payment Gateways](./screens/payment_gateways/) | [`screen.js`](./screens/payment_gateways/screen.js) | [`api.js`](../../../backend/apps/platform/modules/payment_gateways/api.js) |
| `profile_settings` | [Profile & settings](./screens/profile_settings/) | [`screen.js`](./screens/profile_settings/screen.js) | Custom/local |
| `reports` | [Reports](./screens/reports/) | [`screen.js`](./screens/reports/screen.js) | Custom/local |
| `roles` | [Roles](./screens/roles/) | [`screen.js`](./screens/roles/screen.js) | [`api.js`](../../../backend/apps/platform/modules/roles/api.js) |
| `subscriptions` | [Subscriptions](./screens/subscriptions/) | [`screen.js`](./screens/subscriptions/screen.js) | [`api.js`](../../../backend/apps/platform/modules/subscriptions/api.js) |
| `team` | [Team](./screens/team/) | [`screen.js`](./screens/team/screen.js) | [`api.js`](../../../backend/apps/platform/modules/team/api.js) |

Open a screen from the sidebar when the signed-in role has access.
