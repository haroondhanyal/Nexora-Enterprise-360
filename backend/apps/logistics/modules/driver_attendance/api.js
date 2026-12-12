// API module contract for driver_attendance. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "driver_attendance",
  "route": "/api/driver_attendance",
  "fields": [
    "name",
    "driverId",
    "attendanceDate",
    "status",
    "notes"
  ],
  "required": [
    "name",
    "driverId",
    "attendanceDate",
    "status"
  ]
};
