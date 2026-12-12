// API module contract for automations. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "automations",
  "route": "/api/automations",
  "fields": [
    "name",
    "triggerEvent",
    "moduleFilter",
    "action",
    "status"
  ],
  "required": [
    "name",
    "triggerEvent",
    "action"
  ]
};
