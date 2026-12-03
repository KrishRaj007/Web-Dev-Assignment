# PRD: Inventory and Data Management System (Lab Assignment 3)

## Overview
A RESTful backend built with Node.js, Express.js, MongoDB, Mongoose, and dotenv to manage a warehouse/store product catalogue, stock adjustments, filtering/sorting/pagination, and aggregation reports.

## Scope & Requirements
1. **Product Schema & Validation (`models/Product.js`)**: Mongoose schema with `name`, `sku` (unique), `category`, `price` (>= 0), `quantity` (>= 0), `reorderLevel` (>= 0), `supplier`, timestamps, and virtual `stockValue` (`price * quantity`).
2. **Product CRUD & Stock APIs (`routes/productRoutes.js`)**:
   - `POST /api/products` (`201`)
   - `GET /api/products` with filtering, sorting, and pagination (`200`)
   - `GET /api/products/:id` (`200` / `404`)
   - `PUT /api/products/:id` (`200` / `404`)
   - `PATCH /api/products/:id/stock` safe restock/sale adjustment (`200` / `400` / `404`)
   - `DELETE /api/products/:id` (`200` / `404`)
3. **Aggregation Reports (`routes/productRoutes.js`)**:
   - `GET /api/products/low-stock` — products with `quantity <= reorderLevel`
   - `GET /api/products/summary` — category-wise inventory summary (`totalItems`, `totalQuantity`, `totalStockValue`, `avgPrice`)
4. **Middleware (`middleware/validate.js`, `middleware/errorHandler.js`)**: Input validation and centralized Mongoose/Express error handling.
5. **Configuration (`.env`, `config/db.js`)**: Environment variables managed with `dotenv`.
