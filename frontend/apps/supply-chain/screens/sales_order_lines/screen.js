// UI screen definition for Sales order items.
export const screen = {
  "id": "sales_order_lines",
  "label": "Sales order items",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Sales order items",
    "description": "Add extra products to a draft sales order before approving it.",
    "add": "Add sales item",
    "fields": [
      [
        "salesOrderId",
        "Draft sales order",
        "relation",
        "sales_orders"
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
        "quantity",
        "Quantity",
        "number"
      ],
      [
        "unitPrice",
        "Unit price",
        "number"
      ]
    ]
  },
  "columns": [
    [
      "salesOrderId",
      "Sales order"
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
      "quantity",
      "Quantity"
    ],
    [
      "unitPrice",
      "Unit price"
    ]
  ]
};
