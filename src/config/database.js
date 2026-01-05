import { PrismaClient } from "@prisma/client"

// Singleton pattern for Prisma Client
let prisma

if (process.env.NODE_ENV === "production") {
  prisma = new PrismaClient()
} else {
  if (!global.prisma) {
    global.prisma = new PrismaClient({
      log: ["query", "info", "warn", "error"],
    })
  }
  prisma = global.prisma
}

export default prisma
