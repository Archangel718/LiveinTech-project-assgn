/**
 * Order Microservice
 * This is a standalone microservice for order management
 */
import express from "express"
import cors from "cors"
import helmet from "helmet"
import "express-async-errors"
import { config } from "../../config/index.js"
import orderRoutes from "../../routes/orderRoutes.js"
import errorHandler, { notFoundHandler } from "../../middlewares/errorHandler.js"

const app = express()

// Middlewares
app.use(helmet())
app.use(cors())
app.use(express.json())

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "Order Service is running" })
})

// Routes
app.use("/api/orders", orderRoutes)

// Error handling
app.use(notFoundHandler)
app.use(errorHandler)

const PORT = config.services.orderService.port

app.listen(PORT, () => {
  console.log(`🛒 Order Service running on port ${PORT}`)
})
