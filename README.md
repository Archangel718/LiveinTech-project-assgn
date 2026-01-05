# Node.js Express Microservices Backend

A production-ready Node.js Express backend with PostgreSQL, Prisma ORM, and MVC architecture following microservices pattern.

## 🚀 Features

- **MVC Architecture**: Organized code structure with Models, Views, and Controllers
- **Microservices Ready**: Separate services for Users, Products, and Orders
- **PostgreSQL Database**: Robust relational database with Prisma ORM
- **Error Handling**: Comprehensive error handling with custom error classes
- **Authentication**: JWT-based authentication with bcrypt password hashing
- **Validation**: Request validation using Joi
- **Security**: Helmet, CORS, and other security best practices
- **API Documentation**: Well-structured RESTful APIs

## 📁 Project Structure

```
src/
├── config/              # Configuration files
│   ├── database.js      # Prisma client configuration
│   └── index.js         # App configuration
├── controllers/         # Route controllers (MVC)
│   ├── userController.js
│   ├── productController.js
│   └── orderController.js
├── middlewares/         # Custom middlewares
│   ├── auth.js          # Authentication middleware
│   ├── errorHandler.js  # Error handling middleware
│   ├── validator.js     # Validation middleware
│   └── asyncHandler.js  # Async error wrapper
├── models/              # Database models (via Prisma schema)
├── routes/              # API routes
│   ├── userRoutes.js
│   ├── productRoutes.js
│   └── orderRoutes.js
├── services/            # Microservices
│   ├── user/            # User microservice
│   ├── product/         # Product microservice
│   └── order/           # Order microservice
├── utils/               # Utility functions
│   └── errors/          # Error classes
├── validations/         # Joi validation schemas
│   ├── userValidation.js
│   ├── productValidation.js
│   └── orderValidation.js
├── app.js               # Express app setup
└── index.js             # Server entry point
```

## 🛠️ Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd express-microservices-backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Configure environment variables**
```bash
cp .env.example .env
# Edit .env with your database credentials
```

4. **Setup database**
```bash
# Generate Prisma client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Or push schema to database
npm run prisma:push
```

5. **Start the server**
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

## 🔑 Environment Variables

```env
DATABASE_URL="postgresql://username:password@localhost:5432/mydb"
PORT=3000
NODE_ENV=development
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
```

## 📚 API Endpoints

### Users
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/me` - Get current user (Protected)
- `GET /api/users` - Get all users (Admin)
- `GET /api/users/:id` - Get user by ID (Protected)
- `PATCH /api/users/:id` - Update user (Protected)
- `DELETE /api/users/:id` - Delete user (Admin)

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Admin)
- `PATCH /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Orders
- `POST /api/orders` - Create order (Protected)
- `GET /api/orders/my-orders` - Get user orders (Protected)
- `GET /api/orders` - Get all orders (Admin)
- `GET /api/orders/:id` - Get order by ID (Protected)
- `PATCH /api/orders/:id/status` - Update order status (Admin)
- `DELETE /api/orders/:id` - Cancel order (Protected)

## 🎯 Microservices

All microservices now run on a single port (3001) with different routes:

```bash
# Start the main backend service (Port 3001)
npm run dev

# The service handles:
# - User Service: /api/users
# - Product Service: /api/products  
# - Order Service: /api/orders
```

## 🔒 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-token>
```

## ⚠️ Error Handling

The API uses a comprehensive error handling system:
- Custom `AppError` class for operational errors
- Prisma error handling (unique constraints, not found, etc.)
- JWT error handling
- Validation error handling
- Global error handler middleware

## 🧪 Testing

```bash
# Test health endpoint
curl http://localhost:3000/health
```

## 📝 License

ISC
# LiveinTech-project-assgn
# LiveinTech-project-assgn
# LiveinTech-project-assgn
# LiveinTech-project-assgn
