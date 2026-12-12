// UI screen definition for Payroll. Rendered by shared table/form components.
export const screen = {
  "id": "payroll",
  "label": "Payroll",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Payroll records",
    "description": "Calculate local payroll estimates using base pay, other deductions and a per-record withholding rate. This is not statutory tax advice.",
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
        "Other deductions",
        "number"
      ],
      [
        "taxRatePercent",
        "Local withholding estimate (%)",
        "number",
        "",
        true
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
      "taxAmount",
      "Tax estimate"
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
