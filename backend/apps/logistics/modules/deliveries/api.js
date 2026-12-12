// API module contract for deliveries. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "deliveries",
  "route": "/api/deliveries",
  "fields": [
    "shipmentId",
    "recipient",
    "deliveredAt",
    "proofNotes",
    "signatureName",
    "failedReason",
    "status"
  ],
  "required": [
    "shipmentId",
    "recipient"
  ]
};
