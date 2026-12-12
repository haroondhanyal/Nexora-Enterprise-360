// API module contract for purchase_returns; shared tenant-safe router owns persistence and workflows.
module.exports = {
  "name": "purchase_returns",
  "route": "/api/purchase_returns",
  "fields": [
    'branchId',
    "name",
    "purchaseOrderId",
    "purchaseOrderLineId",
    "quantity",
    "reason",
    "status"
  ],
  "required": [
    "name",
    "purchaseOrderId",
    "quantity",
    "reason"
  ]
};
