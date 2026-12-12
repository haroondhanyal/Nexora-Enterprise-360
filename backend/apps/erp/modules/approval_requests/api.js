// Local module contract; tenant-scoped CRUD is handled by the shared router.
module.exports = {
  "name": "approval_requests",
  "route": "/api/approval_requests",
  "fields": [
    'branchId',
    "name",
    "resourceModule",
    "resourceId",
    "requestedBy",
    "approvalLevels",
    "currentLevel",
    "approverChain",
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
