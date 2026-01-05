import app from "./app.js"
import { config } from "./config/index.js"
import prisma from "./config/database.js"

const PORT = config.port

// Start server
const server = app.listen(PORT, () => {
  console.log(`🚀 Server running in ${config.nodeEnv} mode on port ${PORT}`)
})

// Handle unhandled promise rejections
process.on("unhandledRejection", (err) => {
  console.error("UNHANDLED REJECTION! 💥 Shutting down...")
  console.error(err.name, err.message)
  server.close(() => {
    process.exit(1)
  })
})

// Handle SIGTERM
process.on("SIGTERM", () => {
  console.log("👋 SIGTERM RECEIVED. Shutting down gracefully")
  server.close(() => {
    console.log("💥 Process terminated!")
  })
})

// Graceful shutdown
process.on("SIGINT", async () => {
  console.log("👋 SIGINT RECEIVED. Shutting down gracefully")
  await prisma.$disconnect()
  server.close(() => {
    console.log("💥 Process terminated!")
    process.exit(0)
  })
})
