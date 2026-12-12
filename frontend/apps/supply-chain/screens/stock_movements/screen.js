// UI screen definition for Stock movements. Rendered by shared table/form components.
export const screen = {
  "id": "stock_movements",
  "label": "Stock movements",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Stock movements",
    "description": "Record receipts, issues, adjustments and transfers. Warehouse/bin stock cannot be issued below zero.",
    "add": "Record movement",
    "fields": [
      [
        "name",
        "Movement reference"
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
        "From / destination warehouse",
        "relation",
        "warehouses"
      ],
      [
        "warehouseLocationId",
        "Source bin",
        "relation",
        "warehouse_locations",
        true
      ],
      [
        "destinationWarehouseId",
        "Transfer to warehouse",
        "relation",
        "warehouses",
        true
      ],
      [
        "destinationLocationId",
        "Transfer to bin",
        "relation",
        "warehouse_locations",
        true
      ],
      [
        "direction",
        "Movement",
        "select",
        "Receive|Issue|Transfer|Adjustment"
      ],
      [
        "quantity",
        "Quantity",
        "number"
      ],
      [
        "batchNumber",
        "Batch / lot number (receipts)",
        "text",
        "",
        true
      ],
      [
        "expiryDate",
        "Expiry date (receipts)",
        "date",
        "",
        true
      ],
      [
        "reference",
        "Source reference"
      ],
      [
        "notes",
        "Notes"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Movement"
    ],
    [
      "productId",
      "Product"
    ],
    [
      "variantId",
      "Variant"
    ],
    [
      "warehouseId",
      "Warehouse"
    ],
    [
      "warehouseLocationId",
      "Source bin"
    ],
    [
      "destinationWarehouseId",
      "Transfer to"
    ],
    [
      "destinationLocationId",
      "Transfer bin"
    ],
    [
      "direction",
      "Type"
    ],
    [
      "quantity",
      "Quantity"
    ],
    [
      "batchNumber",
      "Batch"
    ],
    [
      "expiryDate",
      "Expiry"
    ],
    [
      "reference",
      "Source"
    ],
    [
      "createdAt",
      "Recorded"
    ]
  ]
};
