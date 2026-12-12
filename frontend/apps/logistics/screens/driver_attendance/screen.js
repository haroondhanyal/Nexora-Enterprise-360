// UI screen definition for Driver attendance. Rendered by shared table/form components.
export const screen = {
  "id": "driver_attendance",
  "label": "Driver attendance",
  "kind": "record",
  "renderer": "moduleScreen",
  "definition": {
    "title": "Driver attendance",
    "description": "Record driver attendance and absence notes.",
    "add": "Record attendance",
    "fields": [
      [
        "name",
        "Attendance entry"
      ],
      [
        "driverId",
        "Driver",
        "relation",
        "drivers"
      ],
      [
        "attendanceDate",
        "Date",
        "date"
      ],
      [
        "status",
        "Attendance",
        "select",
        "Present|Absent|Leave"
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
      "Attendance"
    ],
    [
      "driverId",
      "Driver"
    ],
    [
      "attendanceDate",
      "Date"
    ],
    [
      "status",
      "Status"
    ],
    [
      "notes",
      "Notes"
    ]
  ]
};
