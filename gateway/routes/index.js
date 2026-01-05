const express = require("express")
const { createProxyMiddleware } = require("http-proxy-middleware")
const { authenticateToken } = require("../middlewares/authMiddleware")
const { authLimiter, apiLimiter } = require("../middlewares/rateLimiter")
const config = require("../config/services")

const router = express.Router()

// Health check endpoint
router.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "API Gateway is running",
    timestamp: new Date().toISOString(),
    services: {
      users: config.services.users.url,
      products: config.services.products.url,
      orders: config.services.orders.url,
    },
  })
})

// Proxy configuration options
const createProxyOptions = (serviceUrl) => ({
  target: serviceUrl,
  changeOrigin: true,
  logLevel: config.nodeEnv === "development" ? "debug" : "error",
  onProxyReq: (proxyReq, req, res) => {
    // Forward user information if available
    if (req.user) {
      proxyReq.setHeader("X-User-Id", req.user.id)
      proxyReq.setHeader("X-User-Email", req.user.email)
    }
  },
  onError: (err, req, res) => {
    console.error("[Proxy Error]:", err.message)
    res.status(503).json({
      success: false,
      message: "Service temporarily unavailable",
      error: config.nodeEnv === "development" ? err.message : undefined,
    })
  },
})

// User Service Routes (auth endpoints have stricter rate limiting)
router.use("/users/register", authLimiter, createProxyMiddleware(createProxyOptions(config.services.users.url)))

router.use("/users/login", authLimiter, createProxyMiddleware(createProxyOptions(config.services.users.url)))

router.use(
  "/users",
  apiLimiter,
  authenticateToken,
  createProxyMiddleware(createProxyOptions(config.services.users.url)),
)

// Product Service Routes
router.use("/products", apiLimiter, createProxyMiddleware(createProxyOptions(config.services.products.url)))

// Order Service Routes (requires authentication)
router.use(
  "/orders",
  apiLimiter,
  authenticateToken,
  createProxyMiddleware(createProxyOptions(config.services.orders.url)),
)

module.exports = router
