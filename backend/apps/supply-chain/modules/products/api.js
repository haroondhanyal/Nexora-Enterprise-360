// API module contract for products. Tenant-safe CRUD is served by the shared API router.
module.exports = {
  "name": "products",
  "route": "/api/products",
  "fields": [
    'branchId',
    "name",
    "sku",
    "category",
    "barcode",
    "unit",
    "costPrice",
    "salePrice",
    "reorderLevel",
    "status"
  ],
  "required": [
    "name",
    "sku",
    "unit"
  ]
};
