// UI screen definition for Deliveries. Rendered by shared table/form components.
export const screen = {
  "id": "deliveries",
  "label": "Deliveries",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Deliveries",
    "description": "Record delivery outcomes and proof of delivery details.",
    "add": "Record delivery",
    "fields": [
      [
        "shipmentId",
        "Shipment",
        "relation",
        "shipments"
      ],
      [
        "recipient",
        "Received by"
      ],
      [
        "deliveredAt",
        "Delivery date",
        "date"
      ],
      [
        "proofNotes",
        "Proof of delivery notes"
      ],
      [
        "signatureName",
        "Signature name"
      ],
      [
        "failedReason",
        "Failure reason"
      ],
      [
        "status",
        "Status",
        "select",
        "Scheduled|Out for delivery|Delivered|Failed|Returned"
      ]
    ]
  },
  "columns": [
    [
      "shipmentId",
      "Shipment"
    ],
    [
      "recipient",
      "Received by"
    ],
    [
      "deliveredAt",
      "Delivered"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
