// API module contract for accounts. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "accounts",
  "route": "/api/accounts",
  "fields": [
    "name",
    "code",
    "accountType",
    "openingBalance",
    "status"
  ],
  "required": [
    "name",
    "code",
    "accountType"
  ]
};
