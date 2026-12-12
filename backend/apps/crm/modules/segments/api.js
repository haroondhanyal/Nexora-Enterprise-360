// API module contract for segments. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "segments",
  "route": "/api/segments",
  "fields": [
    "name",
    "audience",
    "filterField",
    "filterValue",
    "status"
  ],
  "required": [
    "name",
    "audience",
    "filterField",
    "filterValue"
  ]
};
