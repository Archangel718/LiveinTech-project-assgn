/**
 * Product Microservice
 * This is a standalone microservice for product management
 */
import express from "express"
import cors from "cors"
import helmet from "helmet"
import "express-async-errors"
import { config } from "../../config/index.js"
import productRoutes from "../../routes/productRoutes.js"
import errorHandler, { notFoundHandler } from "../../middlewares/errorHandler.js"

const app = express()

// Middlewares
app.use(helmet())
app.use(cors())
app.use(express.json())

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "Product Service is running" })
})

// Routes
app.use("/api/products", productRoutes)

// Error handling
app.use(notFoundHandler)
app.use(errorHandler)

const PORT = config.services.productService.port

app.listen(PORT, () => {
  console.log(`📦 Product Service running on port ${PORT}`)
})
