// Per-module UI definition; rendered through shared forms and tables.
export const screen = {
  "id": "product_variants",
  "label": "Product variants",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Product variants",
    "description": "Manage options and variant SKUs; stock is counted by variant on movements that name that variant.",
    "add": "Add product variant",
    "fields": [
      [
        "name",
        "Variant"
      ],
      [
        "productId",
        "Product",
        "relation",
        "products"
      ],
      [
        "sku",
        "Variant SKU"
      ],
      [
        "barcode",
        "Barcode"
      ],
      [
        "attributes",
        "Attributes"
      ],
      [
        "costPrice",
        "Cost price",
        "number"
      ],
      [
        "salePrice",
        "Sale price",
        "number"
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
      "Variant"
    ],
    [
      "productId",
      "Product"
    ],
    [
      "sku",
      "SKU"
    ],
    [
      "barcode",
      "Barcode"
    ],
    [
      "onHand",
      "Variant stock"
    ],
    [
      "attributes",
      "Attributes"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
