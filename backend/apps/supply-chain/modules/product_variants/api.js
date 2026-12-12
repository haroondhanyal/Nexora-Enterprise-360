// Local module contract; tenant-scoped CRUD is handled by the shared router.
module.exports = {
  "name": "product_variants",
  "route": "/api/product_variants",
  "fields": [
    'branchId',
    "name",
    "productId",
    "sku",
    "barcode",
    "attributes",
    "costPrice",
    "salePrice",
    "status"
  ],
  "required": [
    "name",
    "productId",
    "sku"
  ]
};
