// UI screen definition for Tracking events. Browser GPS is captured only after an explicit click.
export const screen = {
  "id": "tracking",
  "label": "Tracking events",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Tracking events",
    "description": "Record shipment milestones and update its current tracking status.",
    "add": "Add tracking event",
    "fields": [
      [
        "shipmentId",
        "Shipment",
        "relation",
        "shipments"
      ],
      [
        "eventType",
        "Milestone",
        "select",
        "Picked up|In transit|At customs|Out for delivery|Delivered|Exception|Location update"
      ],
      [
        "location",
        "Location"
      ],
      [
        "latitude",
        "Latitude",
        "number"
      ],
      [
        "longitude",
        "Longitude",
        "number"
      ],
      [
        "accuracyMeters",
        "Accuracy (m)",
        "number"
      ],
      [
        "eventTime",
        "Event time",
        "date"
      ],
      [
        "notes",
        "Notes"
      ]
    ]
  },
  "columns": [
    [
      "shipmentId",
      "Shipment"
    ],
    [
      "eventType",
      "Milestone"
    ],
    [
      "location",
      "Location"
    ],
    [
      "eventTime",
      "Date"
    ],
    [
      "notes",
      "Notes"
    ],
    [
      "latitude",
      "Latitude"
    ],
    [
      "longitude",
      "Longitude"
    ],
    [
      "accuracyMeters",
      "Accuracy m"
    ],
    [
      "mapLink",
      "Map"
    ]
  ]
};
