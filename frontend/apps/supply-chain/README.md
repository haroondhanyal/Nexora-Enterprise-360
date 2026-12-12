# Nexora Supply Chain

This folder contains the Nexora Supply Chain user interface. Each screen owns its UI definition and optional custom renderer; the shared shell registers screens through `frontend/screens/index.js`.

| Module ID | Screen | UI files | API contract |
|---|---|---|---|
| `barcode_scans` | [Barcode scans](./screens/barcode_scans/) | [`screen.js`](./screens/barcode_scans/screen.js) | [`api.js`](../../../backend/apps/supply-chain/modules/barcode_scans/api.js) |
| `inventory_batches` | [Inventory batches](./screens/inventory_batches/) | [`screen.js`](./screens/inventory_batches/screen.js) | [`api.js`](../../../backend/apps/supply-chain/modules/inventory_batches/api.js) |
| `product_variants` | [Product variants](./screens/product_variants/) | [`screen.js`](./screens/product_variants/screen.js) | [`api.js`](../../../backend/apps/supply-chain/modules/product_variants/api.js) |
| `products` | [Products](./screens/products/) | [`screen.js`](./screens/products/screen.js) | [`api.js`](../../../backend/apps/supply-chain/modules/products/api.js) |
| `purchase_order_lines` | [Purchase order items](./screens/purchase_order_lines/) | [`screen.js`](./screens/purchase_order_lines/screen.js) | [`api.js`](../../../backend/apps/supply-chain/modules/purchase_order_lines/api.js) |
| `purchase_orders` | [Purchase orders](./screens/purchase_orders/) | [`screen.js`](./screens/purchase_orders/screen.js) | [`api.js`](../../../backend/apps/supply-chain/modules/purchase_orders/api.js) |
| `purchase_returns` | [Purchase returns](./screens/purchase_returns/) | [`screen.js`](./screens/purchase_returns/screen.js) | [`api.js`](../../../backend/apps/supply-chain/modules/purchase_returns/api.js) |
| `sales_order_lines` | [Sales order items](./screens/sales_order_lines/) | [`screen.js`](./screens/sales_order_lines/screen.js) | [`api.js`](../../../backend/apps/supply-chain/modules/sales_order_lines/api.js) |
| `sales_orders` | [Sales orders](./screens/sales_orders/) | [`screen.js`](./screens/sales_orders/screen.js) | [`api.js`](../../../backend/apps/supply-chain/modules/sales_orders/api.js) |
| `stock_movements` | [Stock movements](./screens/stock_movements/) | [`screen.js`](./screens/stock_movements/screen.js) | [`api.js`](../../../backend/apps/supply-chain/modules/stock_movements/api.js) |
| `supplier_quotes` | [Supplier quotes](./screens/supplier_quotes/) | [`screen.js`](./screens/supplier_quotes/screen.js) | [`api.js`](../../../backend/apps/supply-chain/modules/supplier_quotes/api.js) |
| `suppliers` | [Suppliers](./screens/suppliers/) | [`screen.js`](./screens/suppliers/screen.js) | [`api.js`](../../../backend/apps/supply-chain/modules/suppliers/api.js) |
| `warehouse_locations` | [Warehouse locations](./screens/warehouse_locations/) | [`screen.js`](./screens/warehouse_locations/screen.js) | [`api.js`](../../../backend/apps/supply-chain/modules/warehouse_locations/api.js) |
| `warehouses` | [Warehouses](./screens/warehouses/) | [`screen.js`](./screens/warehouses/screen.js) | [`api.js`](../../../backend/apps/supply-chain/modules/warehouses/api.js) |
| `inventory_report` | [Inventory report](./screens/inventory_report/) | [`screen.js`](./screens/inventory_report/screen.js) | Custom/local |

Open a screen from the sidebar when the signed-in role has access.
