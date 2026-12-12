// UI screen definition for Sales orders. Rendered by shared table/form components.
export const screen = {
  "id": "sales_orders",
  "label": "Sales orders",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Sales orders",
    "description": "Reserve a customer order and deduct stock once it is fulfilled.",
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
