// Local barcode scan log contract.
module.exports = {
  "name": "barcode_scans",
  "route": "/api/barcode_scans",
  "fields": [
    'branchId',
    "name",
    "barcode",
    "scanType",
    "productId",
    "variantId",
    "shipmentId",
    "matchType",
    "status"
  ],
  "required": [
    "name",
    "barcode",
    "scanType"
  ]
};
