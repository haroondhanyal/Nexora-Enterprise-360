// API module contract for shipments. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "shipments",
  "route": "/api/shipments",
  "fields": [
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
