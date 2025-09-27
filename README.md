# 🏭 Inventory Management System API

A robust, backend-heavy API for tracking products in a warehouse, built with **TypeScript**, **Express.js**, and comprehensive error handling.

[![Node.js](https://img.shields.io/badge/Node.js-18%2B-green)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![Express](https://img.shields.io/badge/Express.js-4.18-lightgrey)](https://expressjs.com/)
[![Jest](https://img.shields.io/badge/Jest-29.0-red)](https://jestjs.io/)

## 🎯 Project Overview

This API provides complete inventory management functionality for warehouse operations with robust business logic, proper error handling, and comprehensive validation.

## ✨ Features

### Core Features ✅
- **Full CRUD Operations** for products (Create, Read, Update, Delete)
- **Product Management** with fields: name, description, stock_quantity
- **Inventory Logic** with stock quantity validation (prevents negative stock)
- **Stock Management Endpoints**:
  - Increase stock quantity
  - Decrease stock quantity with insufficient stock error handling
- **Robust Error Handling** with proper HTTP status codes (400, 404, 500)
- **Input Validation** using Joi schema validation

### Bonus Features 🎁
- **Low Stock Threshold Management** per product
- **Low Stock Products Endpoint** to identify products below threshold
- **Comprehensive Unit Tests** with edge case coverage
- **TypeScript** for enhanced type safety and developer experience
- **Clean Architecture** with separation of concerns (Models, Services, Controllers, Routes)

## 🚀 Tech Stack

- **Runtime:** Node.js 18+
- **Language:** TypeScript
- **Framework:** Express.js
- **Validation:** Joi
- **Testing:** Jest + Supertest
- **Architecture:** Clean Architecture (Layered)

## 📋 Prerequisites

- Node.js (version 18 or higher)
- npm or yarn package manager

## 🛠️ Installation & Setup

### 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/inventory-management-api.git
cd inventory-management-api

text

### 2. Install dependencies
npm install

text

### 3. Environment setup
Copy environment template
cp .env.example .env

Edit .env file if needed (optional)
Default settings work for local development
text

### 4. Run the application

#### Development mode
npm run dev

text

#### Production mode
npm run build
npm start

text

The API will start on [**http://localhost:3000**](http://localhost:3000)

## 🧪 Testing

### Run all tests
npm test

text

### Run tests with coverage
npm run test:coverage

text

### Run tests in watch mode
npm run test:watch

text

### Test Coverage Includes:
- ✅ Product creation and validation
- ✅ Stock increase/decrease operations
- ✅ Insufficient stock error handling
- ✅ Edge cases (exact stock removal, negative quantities)
- ✅ Low stock threshold functionality
- ✅ Error handling for non-existent products

## 📚 API Documentation

### Base URL
http://localhost:3000/api/v1

text

### Health Check
GET /health

text

### Products CRUD

#### Create Product
POST /api/v1/products
Content-Type: application/json

{
"name": "Wireless Headphones",
"description": "High-quality wireless headphones",
"stock_quantity": 100,
"low_stock_threshold": 20
}

text

#### Get All Products
GET /api/v1/products

text

#### Get Product by ID
GET /api/v1/products/{id}

text

#### Update Product
PUT /api/v1/products/{id}
Content-Type: application/json

{
"name": "Updated Product Name",
"stock_quantity": 75
}

text

#### Delete Product
DELETE /api/v1/products/{id}

text

### Stock Management

#### Increase Stock
PATCH /api/v1/products/{id}/increase-stock
Content-Type: application/json

{
"quantity": 50
}

text

#### Decrease Stock
PATCH /api/v1/products/{id}/decrease-stock
Content-Type: application/json

{
"quantity": 25
}

text

### Bonus Features

#### Get Low Stock Products
GET /api/v1/products/low-stock

text

## 🏗️ Project Architecture

src/
├── controllers/ # HTTP request handling
├── services/ # Business logic layer
├── models/ # Data models and entities
├── routes/ # API route definitions
├── middleware/ # Custom middleware (validation, error handling)
├── utils/ # Helper utilities and constants
├── types/ # TypeScript type definitions
└── tests/ # Unit tests

text

### Design Patterns Used:
- **Dependency Injection** in controllers
- **Repository Pattern** in services
- **Error Handling Middleware** for consistent error responses
- **Validation Middleware** using Joi schemas

## 🔧 Key Design Decisions

### 1. **In-Memory Storage**
- **Choice:** Used Map<string, ProductModel> for data storage
- **Reason:** Simplifies deployment and testing; easily replaceable with database layer
- **Production Note:** Can be replaced with MongoDB/PostgreSQL without changing business logic

### 2. **UUID for Product IDs**
- **Choice:** Generated UUIDs instead of incremental IDs
- **Reason:** More realistic for distributed systems and prevents enumeration attacks

### 3. **Layered Architecture**
- **Choice:** Separated concerns into Controllers → Services → Models
- **Reason:** Maintainable, testable, and follows SOLID principles

### 4. **Custom Error Classes**
- **Choice:** Created AppError class extending Error
- **Reason:** Consistent error handling with proper HTTP status codes

### 5. **Comprehensive Validation**
- **Choice:** Used Joi for request validation
- **Reason:** Robust validation with custom error messages

## 🚦 Error Handling

The API returns consistent error responses:

{
"success": false,
"message": "Error description",
"error": "Additional error details"
}

text

### Common Error Codes:
- `400` - Bad Request (validation errors, insufficient stock)
- `404` - Product not found
- `500` - Internal server error

## 📊 Example Usage

### Creating and Managing Products

Create a product
curl -X POST http://localhost:3000/api/v1/products
-H "Content-Type: application/json"
-d '{
"name": "Gaming Mouse",
"description": "High-precision gaming mouse",
"stock_quantity": 50,
"low_stock_threshold": 15
}'

Decrease stock
curl -X PATCH http://localhost:3000/api/v1/products/{product-id}/decrease-stock
-H "Content-Type: application/json"
-d '{"quantity": 10}'

Check low stock products
curl http://localhost:3000/api/v1/products/low-stock

text

## 🎥 Demo Video

[📹 Watch the API Demo & Code Walkthrough](YOUR_LOOM_VIDEO_LINK_HERE)

The video covers:
- Live API demonstration
- Code architecture explanation
- Testing workflow
- Error handling examples
- Design decision rationale

## 🔮 Future Enhancements

- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Authentication & Authorization
- [ ] Product categories and suppliers
- [ ] Inventory history tracking
- [ ] Bulk operations support
- [ ] API rate limiting
- [ ] Docker containerization

## 👨‍💻 Author

**Your Name**  
📧 your.email@example.com  
🔗 [LinkedIn Profile](your-linkedin-url)  
🐙 [GitHub Profile](your-github-url)

---

⭐ **If you found this project helpful, please give it a star!**
