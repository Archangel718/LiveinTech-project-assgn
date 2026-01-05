import dotenv from "dotenv"

dotenv.config()

export const config = {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || "development",
  databaseUrl: process.env.DATABASE_URL,
  jwt: {
    secret: process.env.JWT_SECRET || "your-secret-key",
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  },
  services: {
    userService: {
      port: process.env.USER_SERVICE_PORT || 3001,
      url: `http://localhost:${process.env.USER_SERVICE_PORT || 3001}`,
    },
    productService: {
      port: process.env.PRODUCT_SERVICE_PORT || 3002,
      url: `http://localhost:${process.env.PRODUCT_SERVICE_PORT || 3002}`,
    },
    orderService: {
      port: process.env.ORDER_SERVICE_PORT || 3003,
      url: `http://localhost:${process.env.ORDER_SERVICE_PORT || 3003}`,
    },
  },
}
