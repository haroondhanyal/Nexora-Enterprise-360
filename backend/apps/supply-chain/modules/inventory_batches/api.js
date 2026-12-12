// Local module contract; tenant-scoped CRUD is handled by the shared router.
module.exports = {
  "name": "inventory_batches",
  "route": "/api/inventory_batches",
  "fields": [
    'branchId',
    "name",
    "productId",
    "variantId",
    "warehouseId",
    "quantity",
    "receivedDate",
    "expiryDate",
    "status"
  ],
  "required": [
    "name",
    "productId",
    "variantId",
    "warehouseId",
    "quantity"
  ]
};
