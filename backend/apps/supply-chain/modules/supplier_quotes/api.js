// API module contract for supplier_quotes; shared tenant-safe router owns persistence and workflows.
module.exports = {
  "name": "supplier_quotes",
  "route": "/api/supplier_quotes",
  "fields": [
    'branchId',
    "name",
    "supplierId",
    "productId",
    "quotedUnitCost",
    "validUntil",
    "notes",
    "status"
  ],
  "required": [
    "name",
    "supplierId",
    "productId",
    "quotedUnitCost"
  ]
};
