// API module contract for journal_entries. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "journal_entries",
  "route": "/api/journal_entries",
  "fields": [
    'branchId',
    "name",
    "entryDate",
    "debitAccountCode",
    "creditAccountCode",
    "description",
    "amount",
    "reference"
  ],
  "required": [
    "name",
    "entryDate",
    "debitAccountCode",
    "creditAccountCode",
    "amount"
  ]
};
