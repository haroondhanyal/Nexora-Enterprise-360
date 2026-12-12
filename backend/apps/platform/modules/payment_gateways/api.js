// Local module contract; secrets are never accepted or stored by this screen.
module.exports = {
  "name": "payment_gateways",
  "route": "/api/payment_gateways",
  "fields": [
    'branchId',
    "name",
    "provider",
    "currency",
    "secretEnvKey",
    "webhookEnvKey",
    "status"
  ],
  "required": [
    "name",
    "provider",
    "status"
  ]
};
