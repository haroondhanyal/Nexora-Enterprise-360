// API module contract for purchase_orders; shared tenant-safe router owns persistence and workflows.
module.exports = {
  "name": "purchase_orders",
  "route": "/api/purchase_orders",
  "fields": [
    'branchId',
    "name",
    "supplierId",
    "supplierQuoteId",
    "productId",
    "variantId",
    "warehouseId",
    "quantity",
    "batchNumber",
    "expiryDate",
    "unitCost",
    "expectedDate",
    "status"
  ],
  "required": [
    "name",
    "supplierId",
    "productId",
    "warehouseId",
    "quantity",
    "unitCost"
  ]
};
