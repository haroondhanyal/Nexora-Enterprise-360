// UI screen definition for Trips. Rendered by shared table/form components.
export const screen = {
  "id": "trips",
  "label": "Trips",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Trips",
    "description": "Assign shipments, vehicles and drivers to scheduled trips.",
    "add": "Plan trip",
    "fields": [
      [
        "name",
        "Trip reference"
      ],
      [
        "shipmentId",
        "Shipment",
        "relation",
        "shipments"
      ],
      [
        "vehicleId",
        "Vehicle",
        "relation",
        "fleet"
      ],
      [
        "driverId",
        "Driver",
        "relation",
        "drivers"
      ],
      [
        "scheduledDate",
        "Scheduled date",
        "date"
      ],
      [
        "origin",
        "Origin"
      ],
      [
        "destination",
        "Destination"
      ],
      [
        "status",
        "Status",
        "select",
        "Planned|Dispatched|In progress|Completed|Cancelled"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Trip"
    ],
    [
      "shipmentId",
      "Shipment"
    ],
    [
      "vehicleId",
      "Vehicle"
    ],
    [
      "driverId",
      "Driver"
    ],
    [
      "scheduledDate",
      "Scheduled"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
