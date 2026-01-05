# API Gateway Service

The API Gateway is the single entry point for all client requests to the microservices architecture.

## Features

- **Request Routing**: Routes requests to appropriate microservices
- **Authentication**: JWT token verification before forwarding requests
- **Rate Limiting**: Protects services from abuse
- **Load Balancing**: Can distribute load across service instances
- **Centralized Logging**: Logs all incoming requests
- **Security**: CORS, Helmet, and compression middleware

## Setup

1. Install dependencies:
```bash
cd gateway
npm install
```

2. Configure environment:
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. Start the gateway:
```bash
npm run dev  # Development
npm start    # Production
```

## API Routes

All routes are prefixed with `/api`

### User Service (`/api/users`)
- `POST /api/users/register` - Register new user (rate limited: 5/15min)
- `POST /api/users/login` - Login user (rate limited: 5/15min)
- `GET /api/users/profile` - Get user profile (requires auth)
- `PUT /api/users/profile` - Update user profile (requires auth)

### Product Service (`/api/products`)
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (requires auth)
- `PUT /api/products/:id` - Update product (requires auth)
- `DELETE /api/products/:id` - Delete product (requires auth)

### Order Service (`/api/orders`)
- `GET /api/orders` - Get user orders (requires auth)
- `GET /api/orders/:id` - Get order by ID (requires auth)
- `POST /api/orders` - Create order (requires auth)
- `PUT /api/orders/:id` - Update order (requires auth)

## Configuration

Edit `gateway/.env` to configure:
- Gateway port (default: 8000)
- Backend service URL (default: http://localhost:3001)
- JWT secret (must match backend service)
- Rate limiting settings

Example:
```env
PORT=8000
BACKEND_SERVICE_URL=http://localhost:3001
JWT_SECRET=your-secret-key-change-this-in-production
```

## How It Works

1. Client sends request to Gateway (e.g., `http://localhost:8000/api/users/login`)
2. Gateway applies middleware (rate limiting, auth if needed)
3. Gateway proxies request to Backend Service (`http://localhost:3001/api/users/login`)
4. Backend Service processes request through appropriate route handler
5. Response flows back through Gateway to Client

All business logic services (users, products, orders) are consolidated into a single backend application running on port 3001, making deployment simpler while maintaining clean separation through routing.

## Architecture

```
Client → API Gateway (Port 8000) → Backend Service (Port 3001)
                                    ├── /api/users (User routes)
                                    ├── /api/products (Product routes)
                                    └── /api/orders (Order routes)
