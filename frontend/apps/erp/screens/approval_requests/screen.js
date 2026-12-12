// Per-module UI definition; rendered through shared forms and tables.
export const screen = {
  "id": "approval_requests",
  "label": "Approval requests",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Approval requests",
    "description": "Submit records through active amount-based approval policies and retain each decision.",
    "add": "Add approval request",
    "fields": [
      [
        "name",
        "Request"
      ],
      [
        "resourceModule",
        "Record type",
        "select",
        "purchase_orders|supplier_bills|expenses|timesheets|payroll"
      ],
      [
        "resourceId",
        "Record ID"
      ],
      [
        "requestedBy",
        "Requested by"
      ],
      [
        "approvalLevels",
        "Required approval steps",
        "number"
      ],
      [
        "currentLevel",
        "Completed steps",
        "number"
      ],
      [
        "approver",
        "Current approver"
      ],
      [
        "decisionNotes",
        "Decision notes"
      ],
      [
        "status",
        "Status",
        "select",
        "Draft|Submitted|Approved|Rejected"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Request"
    ],
    [
      "resourceModule",
      "Record type"
    ],
    [
      "resourceId",
      "Record ID"
    ],
    [
      "approvalLevels",
      "Required"
    ],
    [
      "currentLevel",
      "Completed"
    ],
    [
      "approver",
      "Approver"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
