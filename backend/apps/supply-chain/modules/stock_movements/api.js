// API module contract for stock_movements. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "stock_movements",
  "route": "/api/stock_movements",
  "fields": [
    'branchId',
    "name",
    "productId",
    "variantId",
    "warehouseId",
    "warehouseLocationId",
    "destinationWarehouseId",
    "destinationLocationId",
    "direction",
    "quantity",
    "batchNumber",
    "expiryDate",
    "reference",
    "purchaseOrderId",
    "salesOrderId",
    "notes"
  ],
  "required": [
    "name",
    "productId",
    "warehouseId",
    "direction",
    "quantity"
  ]
};
