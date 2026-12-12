// UI screen definition for Expenses. Rendered by shared table/form components.
export const screen = {
  "id": "expenses",
  "label": "Expenses",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Expenses",
    "description": "Track project and employee expenses through a simple approval status.",
    "add": "Add expense",
    "fields": [
      [
        "name",
        "Expense reference"
      ],
      [
        "projectId",
        "Project",
        "relation",
        "projects"
      ],
      [
        "employeeId",
        "Employee",
        "relation",
        "employees"
      ],
      [
        "category",
        "Category"
      ],
      [
        "amount",
        "Amount",
        "number"
      ],
      [
        "expenseDate",
        "Expense date",
        "date"
      ],
      [
        "receiptReference",
        "Receipt reference"
      ],
      [
        "status",
        "Status",
        "select",
        "Draft|Submitted|Approved|Rejected|Paid"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Expense"
    ],
    [
      "projectId",
      "Project"
    ],
    [
      "category",
      "Category"
    ],
    [
      "amount",
      "Amount"
    ],
    [
      "expenseDate",
      "Date"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
