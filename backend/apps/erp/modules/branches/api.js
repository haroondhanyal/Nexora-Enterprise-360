// Local module contract; secrets are never accepted or stored by this screen.
module.exports = {
  "name": "branches",
  "route": "/api/branches",
  "fields": [
    "name",
    "code",
    "city",
    "country",
    "status"
  ],
  "required": [
    "name",
    "code"
  ]
};
