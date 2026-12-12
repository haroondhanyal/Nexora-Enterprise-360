
This folder contains the Nexora Logistics user interface. Each screen owns its UI definition and optional custom renderer; the shared shell registers screens through `frontend/screens/index.js`.

| Module ID | Screen | UI files | API contract |
|---|---|---|---|
| `customs_documents` | [Customs Documents](./screens/customs_documents/) | [`screen.js`](./screens/customs_documents/screen.js) | [`api.js`](../../../backend/apps/logistics/modules/customs_documents/api.js) |
| `deliveries` | [Deliveries](./screens/deliveries/) | [`screen.js`](./screens/deliveries/screen.js) | [`api.js`](../../../backend/apps/logistics/modules/deliveries/api.js) |
| `dispatch` | [Dispatch](./screens/dispatch/) | [`screen.js`](./screens/dispatch/screen.js) | Custom/local |
| `driver_attendance` | [Driver Attendance](./screens/driver_attendance/) | [`screen.js`](./screens/driver_attendance/screen.js) | [`api.js`](../../../backend/apps/logistics/modules/driver_attendance/api.js) |
| `drivers` | [Drivers](./screens/drivers/) | [`screen.js`](./screens/drivers/screen.js) | [`api.js`](../../../backend/apps/logistics/modules/drivers/api.js) |
| `fleet` | [Fleet](./screens/fleet/) | [`screen.js`](./screens/fleet/screen.js) | [`api.js`](../../../backend/apps/logistics/modules/fleet/api.js) |
| `freight` | [Freight](./screens/freight/) | [`screen.js`](./screens/freight/screen.js) | [`api.js`](../../../backend/apps/logistics/modules/freight/api.js) |
| `fuel_records` | [Fuel Records](./screens/fuel_records/) | [`screen.js`](./screens/fuel_records/screen.js) | [`api.js`](../../../backend/apps/logistics/modules/fuel_records/api.js) |
| `maintenance` | [Maintenance](./screens/maintenance/) | [`screen.js`](./screens/maintenance/screen.js) | [`api.js`](../../../backend/apps/logistics/modules/maintenance/api.js) |
| `route_plans` | [Route Plans](./screens/route_plans/) | [`screen.js`](./screens/route_plans/screen.js) | [`api.js`](../../../backend/apps/logistics/modules/route_plans/api.js) |
| `shipments` | [Shipments](./screens/shipments/) | [`screen.js`](./screens/shipments/screen.js) | [`api.js`](../../../backend/apps/logistics/modules/shipments/api.js) |
| `tracking` | [Tracking](./screens/tracking/) | [`screen.js`](./screens/tracking/screen.js) | [`api.js`](../../../backend/apps/logistics/modules/tracking/api.js) |
| `trips` | [Trips](./screens/trips/) | [`screen.js`](./screens/trips/screen.js) | [`api.js`](../../../backend/apps/logistics/modules/trips/api.js) |

Open a screen from the sidebar when the signed-in role has access.
