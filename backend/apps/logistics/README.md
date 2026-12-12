# Nexora Logistics API modules

These per-module field contracts are loaded by the shared local API at startup. Routes retain stable `/api/<module-id>` names. Authentication, tenant scope, common validation and workflow checks are handled by `backend/server.js`.

| Module ID | Area | Route | Contract |
|---|---|---|---|
| `customs_documents` | Customs documents | `/api/customs_documents` | [`api.js`](./modules/customs_documents/api.js) |
| `deliveries` | Deliveries | `/api/deliveries` | [`api.js`](./modules/deliveries/api.js) |
| `driver_attendance` | Driver attendance | `/api/driver_attendance` | [`api.js`](./modules/driver_attendance/api.js) |
| `drivers` | Drivers | `/api/drivers` | [`api.js`](./modules/drivers/api.js) |
| `fleet` | Fleet | `/api/fleet` | [`api.js`](./modules/fleet/api.js) |
| `freight` | Freight forwarding | `/api/freight` | [`api.js`](./modules/freight/api.js) |
| `fuel_records` | Fuel records | `/api/fuel_records` | [`api.js`](./modules/fuel_records/api.js) |
| `maintenance` | Vehicle maintenance | `/api/maintenance` | [`api.js`](./modules/maintenance/api.js) |
| `route_plans` | Route plans | `/api/route_plans` | [`api.js`](./modules/route_plans/api.js) |
| `shipments` | Shipments | `/api/shipments` | [`api.js`](./modules/shipments/api.js) |
| `tracking` | Tracking events | `/api/tracking` | [`api.js`](./modules/tracking/api.js) |
| `trips` | Trips | `/api/trips` | [`api.js`](./modules/trips/api.js) |
