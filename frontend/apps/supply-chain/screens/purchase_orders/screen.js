// UI screen definition for Purchase orders; shared form/table renderer.
export const screen = {
  "id": "purchase_orders",
  "label": "Purchase orders",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Purchase orders",
    "description": "Create supplier orders with optional variant selection, then receive the matching variant stock after approval.",
    "add": "Create purchase order",
    "fields": [
      [
        "name",
        "PO reference"
      ],
      [
        "supplierId",
        "Supplier",
        "relation",
        "suppliers"
      ],
      [
        "supplierQuoteId",
        "Accepted supplier quote",
        "relation",
        "supplier_quotes",
        true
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
        "Receive into warehouse",
        "relation",
        "warehouses"
      ],
      [
        "quantity",
        "Quantity",
        "number"
      ],
      [
        "batchNumber",
        "Received batch / lot (optional)"
      ],
      [
        "expiryDate",
        "Expiry date (optional)",
        "date"
      ],
      [
        "unitCost",
        "Unit cost",
        "number"
      ],
      [
        "expectedDate",
        "Expected date",
        "date"
      ],
      [
        "status",
        "Status",
        "select",
        "Draft|Approved|Received|Cancelled"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "PO"
    ],
    [
      "supplierId",
      "Supplier"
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
      "batchNumber",
      "Batch"
    ],
    [
      "expiryDate",
      "Expiry"
    ],
    [
      "quantity",
      "Qty"
    ],
    [
      "unitCost",
      "Unit cost"
    ],
    [
      "expectedDate",
      "Expected"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
