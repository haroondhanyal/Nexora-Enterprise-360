// API module contract for shipments. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "shipments",
  "route": "/api/shipments",
  "fields": [
    'branchId',
    "reference",
    "customerId",
    "salesOrderId",
    "mode",
    "origin",
    "destination",
    "freightCost",
    "insuranceCost",
    "estimatedDelivery",
    "status"
  ],
  "required": [
    "reference",
    "customerId",
    "mode",
    "origin",
    "destination"
  ]
};
