// Local module contract; secrets are never accepted or stored by this screen.
module.exports = {
  "name": "customs_documents",
  "route": "/api/customs_documents",
  "fields": [
    'branchId',
    "name",
    "shipmentId",
    "documentType",
    "documentNumber",
    "issueDate",
    "expiryDate",
    "status",
    "notes"
  ],
  "required": [
    "name",
    "shipmentId",
    "documentType"
  ]
};
