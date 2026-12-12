// API module contract for tracking. GPS coordinates are optional validated event snapshots.
module.exports = {
  "name": "tracking",
  "route": "/api/tracking",
  "fields": [
    "shipmentId",
    "eventType",
    "location",
    "eventTime",
    "notes",
    "latitude",
    "longitude",
    "accuracyMeters"
  ],
  "required": [
    "shipmentId",
    "eventType"
  ]
};
