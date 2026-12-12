// Local module contract; tenant-scoped CRUD is handled by the shared router.
module.exports = {
  "name": "approval_requests",
  "route": "/api/approval_requests",
  "fields": [
    "name",
    "resourceModule",
    "resourceId",
    "requestedBy",
    "approvalLevels",
    "currentLevel",
    "approver",
    "decisionNotes",
    "status"
  ],
  "required": [
    "name",
    "resourceModule",
    "resourceId"
  ]
};
