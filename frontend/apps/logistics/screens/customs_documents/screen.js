// Separate screen for this local workflow or connection setup.
export const screen = {
  "id": "customs_documents",
  "label": "Customs documents",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Customs documents",
    "description": "Attach customs paperwork, reference numbers and expiry dates to shipments.",
    "add": "Add customs document",
    "fields": [
      [
        "name",
        "Document name"
      ],
      [
        "shipmentId",
        "Shipment",
        "relation",
        "shipments"
      ],
      [
        "documentType",
        "Document type",
        "select",
        "Commercial invoice|Packing list|Certificate of origin|Customs declaration|Other"
      ],
      [
        "documentNumber",
        "Document number"
      ],
      [
        "issueDate",
        "Issue date",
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
        "Draft|Submitted|Cleared|Rejected|Expired"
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
      "Document"
    ],
    [
      "shipmentId",
      "Shipment"
    ],
    [
      "documentType",
      "Type"
    ],
    [
      "documentNumber",
      "Reference"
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
