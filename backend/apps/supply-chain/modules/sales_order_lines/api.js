// API module contract for sales_order_lines; accepted fields and required fields are enforced by the shared API router.
module.exports = {
  "name": "sales_order_lines",
  "route": "/api/sales_order_lines",
  "fields": [
    'branchId',
    "salesOrderId",
    "productId",
    "variantId",
    "quantity",
    "unitPrice"
  ],
  "required": [
    "salesOrderId",
    "productId",
    "quantity",
    "unitPrice"
  ]
};
