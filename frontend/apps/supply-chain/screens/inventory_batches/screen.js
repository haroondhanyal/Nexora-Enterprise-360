// Per-module UI definition; rendered through shared forms and tables.
export const screen = {
  "id": "inventory_batches",
  "label": "Inventory batches",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Inventory batches",
    "description": "Track received lots, remaining quantity and expiry dates.",
    "add": "Add inventory batche",
    "fields": [
      [
        "name",
        "Batch / lot number"
      ],
      [
        "productId",
        "Product",
        "relation",
        "products"
      ],
      [
        "variantId",
        "Variant (optional)",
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
        "Remaining quantity",
        "number"
      ],
      [
        "receivedDate",
        "Received date",
        "date"
      ],
      [
        "expiryDate",
        "Expiry date",
        "date"
      ],
      [
        "status",
        "Status",
        "select",
        "Active|Quarantined|Expired|Depleted"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Batch"
    ],
    [
      "productId",
      "Product"
    ],
    [
      "warehouseId",
      "Warehouse"
    ],
,
    [
      "variantId",
      "Variant"
    ]    [
      "quantity",
      "Remaining"
    ],
    [
      "receivedDate",
      "Received"
    ],
    [
      "expiryDate",
      "Expires"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
