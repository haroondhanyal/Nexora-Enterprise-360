// Local module contract; secrets are never accepted or stored by this screen.
module.exports = {
  "name": "route_plans",
  "route": "/api/route_plans",
  "fields": [
    'branchId',
    "name",
    "tripId",
    "origin",
    "destination",
    "stops",
    "stopsCoordinates",
    "originLatitude",
    "originLongitude",
    "destinationLatitude",
    "destinationLongitude",
    "optimizedStops",
    "plannedDistanceKm",
    "status",
    "notes"
  ],
  "required": [
    "name",
    "tripId",
    "origin",
    "destination"
  ]
};
