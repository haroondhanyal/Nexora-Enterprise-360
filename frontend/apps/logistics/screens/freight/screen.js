// UI screen definition for Freight forwarding. Rendered by shared table/form components.
export const screen = {
  "id": "freight",
  "label": "Freight forwarding",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Freight forwarding",
    "description": "Track import and export freight details connected to shipments.",
    "add": "Add freight record",
    "fields": [
      [
        "name",
        "Freight reference"
      ],
      [
        "shipmentId",
        "Shipment",
        "relation",
        "shipments"
      ],
      [
        "direction",
        "Direction",
        "select",
        "Import|Export"
      ],
      [
        "mode",
        "Freight mode",
        "select",
        "Air|Sea|Road"
      ],
      [
        "containerNumber",
        "Container / airway bill"
      ],
      [
        "status",
        "Status",
        "select",
        "Preparing|In transit|At customs|Cleared|Completed"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Reference"
    ],
    [
      "shipmentId",
      "Shipment"
    ],
    [
      "direction",
      "Direction"
    ],
    [
      "mode",
      "Mode"
    ],
    [
      "containerNumber",
      "Document"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
