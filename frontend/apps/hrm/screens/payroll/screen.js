// UI screen definition for Payroll. Rendered by shared table/form components.
export const screen = {
  "id": "payroll",
  "label": "Payroll",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Payroll records",
    "description": "Calculate base pay minus entered deductions and track review status.",
    "add": "Create payroll record",
    "fields": [
      [
        "name",
        "Payroll reference"
      ],
      [
        "employeeId",
        "Employee",
        "relation",
        "employees"
      ],
      [
        "period",
        "Pay period"
      ],
      [
        "basePay",
        "Base pay",
        "number"
      ],
      [
        "deductions",
        "Deductions",
        "number"
      ],
      [
        "status",
        "Status",
        "select",
        "Draft"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Payroll"
    ],
    [
      "employeeId",
      "Employee"
    ],
    [
      "period",
      "Period"
    ],
    [
      "basePay",
      "Base pay"
    ],
    [
      "deductions",
      "Deductions"
    ],
    [
      "netPay",
      "Net pay"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
