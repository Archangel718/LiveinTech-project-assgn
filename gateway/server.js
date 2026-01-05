const express = require("express")
const cors = require("cors")
const helmet = require("helmet")
const compression = require("compression")
const morgan = require("morgan")
const config = require("./config/services")
const routes = require("./routes")
const errorHandler = require("./middlewares/errorHandler")
const requestLogger = require("./middlewares/requestLogger")

const app = express()
const server = app.listen() // Declare server variable

// Security middleware
app.use(helmet())
app.use(cors())

// Compression middleware
app.use(compression())

// Body parsing middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Logging middleware
if (config.nodeEnv === "development") {
  app.use(morgan("dev"))
}
app.use(requestLogger)

// API routes
app.use("/api", routes)

// Root endpoint
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "API Gateway",
    version: "1.0.0",
    endpoints: {
      health: "/api/health",
      users: "/api/users",
      products: "/api/products",
      orders: "/api/orders",
    },
  })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  })
})

// Error handling middleware (must be last)
app.use(errorHandler)

// Start server
const PORT = config.port
server.listen(PORT, () => {
  console.log(`🚀 API Gateway running on port ${PORT}`)
  console.log(`📍 Environment: ${config.nodeEnv}`)
  console.log(`📡 Connected Services:`)
  console.log(`   - Users: ${config.services.users.url}`)
  console.log(`   - Products: ${config.services.products.url}`)
  console.log(`   - Orders: ${config.services.orders.url}`)
})

// Graceful shutdown
process.on("SIGTERM", () => {
  console.log("SIGTERM signal received: closing HTTP server")
  server.close(() => {
    console.log("HTTP server closed")
  })
})
