// API module contract for sales_orders. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "sales_orders",
  "route": "/api/sales_orders",
  "fields": [
    'branchId',
    "name",
    "customerId",
    "productId",
    "variantId",
    "warehouseId",
    "quantity",
    "unitPrice",
    "orderDate",
    "status"
  ],
  "required": [
    "name",
    "customerId",
    "productId",
    "warehouseId",
    "quantity",
    "unitPrice"
  ]
};
