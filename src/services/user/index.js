/**
 * User Microservice
 * This is a standalone microservice for user management
 */
import express from "express"
import cors from "cors"
import helmet from "helmet"
import "express-async-errors"
import { config } from "../../config/index.js"
import userRoutes from "../../routes/userRoutes.js"
import errorHandler, { notFoundHandler } from "../../middlewares/errorHandler.js"

const app = express()

// Middlewares
app.use(helmet())
app.use(cors())
app.use(express.json())

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "User Service is running" })
})

// Routes
app.use("/api/users", userRoutes)

// Error handling
app.use(notFoundHandler)
app.use(errorHandler)

const PORT = config.services.userService.port

app.listen(PORT, () => {
  console.log(`👤 User Service running on port ${PORT}`)
})
