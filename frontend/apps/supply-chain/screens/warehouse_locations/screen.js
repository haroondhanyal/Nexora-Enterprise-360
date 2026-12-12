// UI screen definition for Warehouse locations. Rendered by shared table/form components.
export const screen = {
  "id": "warehouse_locations",
  "label": "Warehouse locations",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Warehouse locations",
    "description": "Organize warehouse stock by zone, aisle, shelf and bin.",
    "add": "Add location",
    "fields": [
      [
        "name",
        "Location name"
      ],
      [
        "warehouseId",
        "Warehouse",
        "relation",
        "warehouses"
      ],
      [
        "zone",
        "Zone"
      ],
      [
        "aisle",
        "Aisle"
      ],
      [
        "shelf",
        "Shelf"
      ],
      [
        "bin",
        "Bin"
      ],
      [
        "capacity",
        "Capacity",
        "number"
      ],
      [
        "status",
        "Status",
        "select",
        "Active|Inactive"
      ]
    ]
  },
  "columns": [
    [
      "name",
      "Location"
    ],
    [
      "warehouseId",
      "Warehouse"
    ],
    [
      "zone",
      "Zone"
    ],
    [
      "aisle",
      "Aisle"
    ],
    [
      "shelf",
      "Shelf"
    ],
    [
      "bin",
      "Bin"
    ],
    [
      "capacity",
      "Capacity"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
