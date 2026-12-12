// Local module contract; secrets are never accepted or stored by this screen.
module.exports = {
  "name": "email_channels",
  "route": "/api/email_channels",
  "fields": [
    "name",
    "provider",
    "senderEmail",
    "smtpEnvKey",
    "status",
    "notes"
  ],
  "required": [
    "name",
    "provider",
    "status"
  ]
};
