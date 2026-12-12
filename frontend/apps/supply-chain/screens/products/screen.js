// UI screen definition for Products. Rendered by shared table/form components.
export const screen = {
  "id": "products",
  "label": "Products",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Products & inventory",
    "description": "Manage SKUs, prices, reorder levels and stock held across your warehouses.",
    "add": "Add product",
    "fields": [
      [
        "name",
        "Product name"
      ],
      [
        "sku",
        "SKU"
      ],
      [
        "category",
        "Category"
      ],
      [
        "barcode",
        "Barcode"
      ],
      [
        "unit",
        "Unit",
        "select",
        "Each|Box|Kg|Litre|Metre"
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
        "reorderLevel",
        "Low stock alert at",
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
      "Product"
    ],
    [
      "sku",
      "SKU"
    ],
    [
      "category",
      "Category"
    ],
    [
      "barcode",
      "Barcode"
    ],
    [
      "unit",
      "Unit"
    ],
    [
      "stock",
      "On hand"
    ],
    [
      "reorderLevel",
      "Reorder at"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
