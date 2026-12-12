// UI screen definition for Supplier quotes.
export const screen = {
  "id": "supplier_quotes",
  "label": "Supplier quotes",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Supplier quotes",
    "description": "Collect supplier pricing, accept a quote and link it to the purchase order.",
    "add": "Add supplier quote",
    "fields": [
      [
        "name",
        "Quote reference"
      ],
      [
        "supplierId",
        "Supplier",
        "relation",
        "suppliers"
      ],
      [
        "productId",
        "Product",
        "relation",
        "products"
      ],
      [
        "quotedUnitCost",
        "Quoted unit cost",
        "number"
      ],
      [
        "validUntil",
        "Valid until",
        "date"
      ],
      [
        "notes",
        "Notes"
      ],
      [
        "status",
        "Status",
        "select",
        "Draft|Requested|Received|Accepted|Rejected|Expired"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Quote"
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
      "quotedUnitCost",
      "Unit cost"
    ],
    [
      "validUntil",
      "Valid until"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
