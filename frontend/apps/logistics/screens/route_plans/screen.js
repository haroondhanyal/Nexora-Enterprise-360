// Separate screen for this local workflow or connection setup.
export const screen = {
  "id": "route_plans",
  "label": "Route plans",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Route plans",
    "description": "Save a route plan for a trip and locally order coordinate-tagged stops by nearest distance. No live map service is used.",
    "add": "Add route plan",
    "fields": [
      [
        "name",
        "Route plan"
      ],
      [
        "tripId",
        "Trip",
        "relation",
        "trips"
      ],
      [
        "origin",
        "Start"
      ],
      [
        "destination",
        "Destination"
      ],
      [
        "stops",
        "Stops / sequence"
      ],
      [
        "stopsCoordinates",
        "Stops as Name|latitude|longitude, separated by semicolons"
      ],
      [
        "originLatitude",
        "Start latitude",
        "number",
        "",
        true
      ],
      [
        "originLongitude",
        "Start longitude",
        "number",
        "",
        true
      ],
      [
        "destinationLatitude",
        "Destination latitude",
        "number",
        "",
        true
      ],
      [
        "destinationLongitude",
        "Destination longitude",
        "number",
        "",
        true
      ],
      [
        "optimizedStops",
        "Locally optimized stop sequence"
      ],
      [
        "plannedDistanceKm",
        "Planned distance km",
        "number"
      ],
      [
        "status",
        "Status",
        "select",
        "Draft|Planned|In progress|Completed"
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
      "Plan"
    ],
    [
      "tripId",
      "Trip"
    ],
    [
      "origin",
      "From"
    ],
    [
      "destination",
      "To"
    ],
    [
      "stops",
      "Stops"
    ],
    [
      "optimizedStops",
      "Optimized sequence"
    ],
    [
      "plannedDistanceKm",
      "Distance km"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
