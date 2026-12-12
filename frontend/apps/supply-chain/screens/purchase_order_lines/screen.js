// UI screen definition for Purchase order items.
export const screen = {
  "id": "purchase_order_lines",
  "label": "Purchase order items",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Purchase order items",
    "description": "Add extra products to a draft purchase order before approving it.",
    "add": "Add purchase item",
    "fields": [
      [
        "purchaseOrderId",
        "Draft purchase order",
        "relation",
        "purchase_orders"
      ],
      [
        "productId",
        "Product",
        "relation",
        "products"
      ],
,
      [
        "variantId",
        "Variant (optional)",
        "relation",
        "product_variants",
        true
      ]      [
        "batchNumber",
        "Received batch / lot (optional)"
      ],
      [
        "expiryDate",
        "Expiry date (optional)",
        "date"
      ],
      [
        "quantity",
        "Quantity",
        "number"
      ],
      [
        "unitCost",
        "Unit cost",
        "number"
      ]
    ]
  },
  "columns": [
    [
      "purchaseOrderId",
      "Purchase order"
    ],
    [
      "productId",
      "Product"
    ],
,
    [
      "variantId",
      "Variant"
    ]    [
      "batchNumber",
      "Batch"
    ],
    [
      "expiryDate",
      "Expiry"
    ],
    [
      "quantity",
      "Quantity"
    ],
    [
      "unitCost",
      "Unit cost"
    ]
  ]
};
