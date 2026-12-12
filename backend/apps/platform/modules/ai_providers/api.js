// Local module contract; secrets are never accepted or stored by this screen.
module.exports = {
  "name": "ai_providers",
  "route": "/api/ai_providers",
  "fields": [
    "name",
    "provider",
    "model",
    "endpoint",
    "apiEnvKey",
    "status"
  ],
  "required": [
    "name",
    "provider",
    "status"
  ]
};
