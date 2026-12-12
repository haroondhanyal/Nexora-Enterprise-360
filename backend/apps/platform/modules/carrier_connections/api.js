// Local module contract; secrets are never accepted or stored by this screen.
module.exports = {
  "name": "carrier_connections",
  "route": "/api/carrier_connections",
  "fields": [
    'branchId',
    "name",
    "provider",
    "trackingBaseUrl",
    "apiEnvKey",
    "supportedModes",
    "status",
    "notes"
  ],
  "required": [
    "name",
    "provider",
    "status"
  ]
};
