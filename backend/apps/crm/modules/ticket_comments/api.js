// API module contract for ticket_comments; shared tenant-safe router owns persistence and workflows.
module.exports = {
  "name": "ticket_comments",
  "route": "/api/ticket_comments",
  "fields": [
    'branchId',
    "ticketId",
    "comment",
    "visibility"
  ],
  "required": [
    "ticketId",
    "comment"
  ]
};
