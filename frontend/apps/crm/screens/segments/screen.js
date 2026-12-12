// UI screen definition for Customer segments. Rendered by shared table/form components.
export const screen = {
  "id": "segments",
  "label": "Customer segments",
  "kind": "record",
  "renderer": "segmentsScreen",
  "definition": {
    "title": "Customer segments",
    "description": "Save organization-scoped audience filters for campaign planning.",
    "add": "Create segment",
    "fields": [
      [
        "name",
        "Segment name"
      ],
      [
        "audience",
        "Audience",
        "select",
        "Leads|Customers"
      ],
      [
        "filterField",
        "Match field",
        "select",
        "source|status|company"
      ],
      [
        "filterValue",
        "Match value"
      ],
      [
        "status",
        "Status",
        "select",
        "Active|Inactive"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Segment"
    ],
    [
      "audience",
      "Audience"
    ],
    [
      "filterField",
      "Field"
    ],
    [
      "filterValue",
      "Value"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
