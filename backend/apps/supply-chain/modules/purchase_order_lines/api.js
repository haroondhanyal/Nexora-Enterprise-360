// API module contract for purchase_order_lines; accepted fields and required fields are enforced by the shared API router.
module.exports = {
  "name": "purchase_order_lines",
  "route": "/api/purchase_order_lines",
  "fields": [
    'branchId',
    "purchaseOrderId",
    "productId",
    "variantId",
    "quantity",
    "batchNumber",
    "expiryDate",
    "unitCost"
  ],
  "required": [
    "purchaseOrderId",
    "productId",
    "quantity",
    "unitCost"
  ]
};
