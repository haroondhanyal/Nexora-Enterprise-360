// UI screen definition for Fuel records. Rendered by shared table/form components.
export const screen = {
  "id": "fuel_records",
  "label": "Fuel records",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Fuel records",
    "description": "Track fuel use and odometer readings for each vehicle.",
    "add": "Add fuel record",
    "fields": [
      [
        "name",
        "Fuel record"
      ],
      [
        "vehicleId",
        "Vehicle",
        "relation",
        "fleet"
      ],
      [
        "fuelDate",
        "Fuel date",
        "date"
      ],
      [
        "quantity",
        "Fuel quantity",
        "number"
      ],
      [
        "unitCost",
        "Cost per unit",
        "number"
      ],
      [
        "totalCost",
        "Total cost",
        "number"
      ],
      [
        "odometer",
        "Odometer",
        "number"
      ],
      [
        "station",
        "Station"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Fuel record"
    ],
    [
      "vehicleId",
      "Vehicle"
    ],
    [
      "fuelDate",
      "Date"
    ],
    [
      "quantity",
      "Quantity"
    ],
    [
      "unitCost",
      "Unit cost"
    ],
    [
      "totalCost",
      "Total cost"
    ],
    [
      "odometer",
      "Odometer"
    ]
  ]
};
