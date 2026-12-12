// API module contract for subscriptions. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "subscriptions",
  "route": "/api/subscriptions",
  "fields": [
    'branchId',
    "name",
    "plan",
    "billingCycle",
    "seatLimit",
    "renewalDate",
    "status"
  ],
  "required": [
    "name",
    "plan",
    "billingCycle"
  ]
};
