// Scan log UI.
export const screen = {
  "id": "barcode_scans",
  "label": "Barcode scans",
  "kind": "record",
  "renderer": "barcodeDesk",
  "definition": {
    "title": "Barcode scans",
    "description": "Print local Code 39 labels and scan products, variants or shipments with a supported browser camera.",
    "add": "Record scan",
    "fields": [
      [
        "name",
        "Scan reference"
      ],
      [
        "barcode",
        "Scanned code"
      ],
      [
        "scanType",
        "Scan type",
        "select",
        "Product|Shipment|Stock movement|Other"
      ],
      [
        "productId",
        "Product (optional)",
        "relation",
        "products",
        true
      ],
      [
        "shipmentId",
        "Shipment (optional)",
        "relation",
        "shipments",
        true
      ],
      [
        "status",
        "Status",
        "select",
        "Recorded|Unmatched"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Reference"
    ],
    [
      "barcode",
      "Code"
    ],
    [
      "scanType",
      "Type"
    ],
    [
      "productId",
      "Product"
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
