// UI screen definition for Purchase returns.
export const screen = {
  "id": "purchase_returns",
  "label": "Purchase returns",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Purchase returns",
    "description": "Return received goods to a supplier; posting creates a permanent stock issue.",
    "add": "Create return",
    "fields": [
      [
        "name",
        "Return reference"
      ],
      [
        "purchaseOrderId",
        "Received purchase order",
        "relation",
        "purchase_orders"
      ],
      [
        "purchaseOrderLineId",
        "Purchase order item",
        "relation",
        "purchase_order_lines",
        true
      ],
      [
        "quantity",
        "Quantity to return",
        "number"
      ],
      [
        "reason",
        "Reason"
      ],
      [
        "status",
        "Status",
        "select",
        "Draft|Posted|Cancelled"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Return"
    ],
    [
      "purchaseOrderId",
      "Purchase order"
    ],
    [
      "purchaseOrderLineId",
      "PO item"
    ],
    [
      "quantity",
      "Qty"
    ],
    [
      "reason",
      "Reason"
    ],
    [
      "stockMovementId",
      "Stock movement"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
