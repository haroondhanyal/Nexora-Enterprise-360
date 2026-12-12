export const screen = {
  "id": "approval_policies", "label": "Approval policies", "kind": "record", "renderer": "moduleScreen",
  "definition": {
    "title": "Approval policies",
    "description": "Set local approver chains and optional amount ranges for supported finance and purchasing records.",
    "add": "Add approval policy",
    "fields": [
      ["name", "Policy name"],
      ["resourceModule", "Record type", "select", "purchase_orders|supplier_bills|expenses|timesheets|payroll"],
      ["minAmount", "Minimum amount (optional)", "number", "", true],
      ["maxAmount", "Maximum amount (optional)", "number", "", true],
      ["approvalLevels", "Approval steps", "number"],
      ["approvers", "Approver names or emails (comma-separated)"],
      ["status", "Status", "select", "Active|Paused"]
    ]
  },
  "columns": [["name","Policy"],["resourceModule","Record type"],["minAmount","Minimum"],["maxAmount","Maximum"],["approvalLevels","Steps"],["approvers","Approver chain"],["status","Status"]]
};
