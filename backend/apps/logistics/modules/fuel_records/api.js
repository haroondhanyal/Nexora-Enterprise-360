// API module contract for fuel_records. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "fuel_records",
  "route": "/api/fuel_records",
  "fields": [
    'branchId',
    "name",
    "vehicleId",
    "fuelDate",
    "quantity",
    "unitCost",
    "totalCost",
    "odometer",
    "station"
  ],
  "required": [
    "name",
    "vehicleId",
    "fuelDate",
    "quantity",
    "unitCost"
  ]
};
