// UI screen definition for Shipments. Rendered by shared table/form components.
export const screen = {
  "id": "shipments",
  "label": "Shipments",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Shipments",
    "description": "Book and manage customer shipments across your transport modes.",
    "add": "Book shipment",
    "fields": [
      [
        "reference",
        "Shipment reference"
      ],
      [
        "customerId",
        "Customer",
        "relation",
        "customers"
      ],
      [
        "salesOrderId",
        "Sales order",
        "relation",
        "sales_orders",
        true
      ],
      [
        "mode",
        "Transport mode",
        "select",
        "Road|Air|Sea"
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
        "freightCost",
        "Freight cost",
        "number"
      ],
      [
        "insuranceCost",
        "Insurance cost",
        "number"
      ],
      [
        "estimatedDelivery",
        "Estimated delivery",
        "date"
      ],
      [
        "status",
        "Status",
        "select",
        "Booked|Assigned|In transit|At customs|Out for delivery|Delivered|Delayed|Cancelled"
      ]
    ]
  },
  "columns": [
    [
      "reference",
      "Reference"
    ],
    [
      "trackingNumber",
      "Tracking no."
    ],
    [
      "customerId",
      "Customer"
    ],
    [
      "mode",
      "Mode"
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
      "freightCost",
      "Freight cost"
    ],
    [
      "insuranceCost",
      "Insurance"
    ],
    [
      "status",
      "Status"
    ]
  ]
};
