// API module contract for campaigns. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "campaigns",
  "route": "/api/campaigns",
  "fields": [
    'branchId',
    "name",
    "channel",
    "segmentId",
    "subject",
    "scheduledAt",
    "sentCount",
    "openCount",
    "clickCount",
    "status"
  ],
  "required": [
    "name",
    "channel",
    "segmentId"
  ]
};
