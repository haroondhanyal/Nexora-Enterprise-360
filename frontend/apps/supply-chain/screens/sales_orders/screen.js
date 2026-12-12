// UI screen definition for Sales orders. Rendered by shared table/form components.
export const screen = {
  "id": "sales_orders",
  "label": "Sales orders",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Sales orders",
    "description": "Create customer orders with optional variant selection; fulfillment checks and deducts the selected variant stock.",
    "add": "Create sales order",
    "fields": [
      [
        "name",
        "Order reference"
      ],
      [
        "customerId",
        "Customer",
        "relation",
        "customers"
      ],
      [
        "productId",
        "Product",
        "relation",
        "products"
      ],
      [
        "variantId",
        "Product variant (optional)",
        "relation",
        "product_variants",
        true
      ],
      [
        "warehouseId",
        "Warehouse",
        "relation",
        "warehouses"
      ],
      [
        "quantity",
        "Quantity",
        "number"
      ],
      [
        "unitPrice",
        "Unit price",
        "number"
      ],
      [
        "orderDate",
        "Order date",
        "date"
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
      "Order"
    ],
    [
      "customerId",
      "Customer"
    ],
    [
      "productId",
      "Product"
    ],
    [
      "warehouseId",
      "Warehouse"
    ],
    [
      "quantity",
      "Qty"
    ],
    [
      "unitPrice",
      "Price"
    ],
    [
      "shipmentId",
      "Shipment"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
