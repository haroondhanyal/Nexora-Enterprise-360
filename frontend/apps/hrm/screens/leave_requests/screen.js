export const screen = {
  "id": "leave_requests", "label": "Leave requests", "kind": "record", "renderer": "moduleScreen",
  "definition": {
    "title": "Leave requests",
    "description": "Submit employee leave dates and retain HR decisions locally.",
    "add": "Request leave",
    "fields": [
      ["name", "Request reference"],
      ["employeeId", "Employee", "relation", "employees"],
      ["leaveType", "Leave type", "select", "Annual|Sick|Unpaid|Personal|Other"],
      ["startDate", "Start date", "date"],
      ["endDate", "End date", "date"],
      ["reason", "Reason"],
      ["decisionNotes", "HR decision notes"],
      ["status", "Status", "select", "Draft"]
    ]
  },
  "columns": [["name","Request"],["employeeId","Employee"],["leaveType","Type"],["startDate","From"],["endDate","To"],["decisionNotes","HR notes"],["status","Status"]]
};
