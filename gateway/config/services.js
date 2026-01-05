const dotenv = require("dotenv")
dotenv.config()

const BACKEND_SERVICE_URL = process.env.BACKEND_SERVICE_URL || "http://localhost:3001"

module.exports = {
  port: process.env.PORT || 8000,
  nodeEnv: process.env.NODE_ENV || "development",
  jwtSecret: process.env.JWT_SECRET,
  services: {
    users: {
      url: BACKEND_SERVICE_URL,
      path: "/api/users",
    },
    products: {
      url: BACKEND_SERVICE_URL,
      path: "/api/products",
    },
    orders: {
      url: BACKEND_SERVICE_URL,
      path: "/api/orders",
    },
  },
  rateLimit: {
    windowMs: Number.parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
    max: Number.parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
  },
}
