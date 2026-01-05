import jwt from "jsonwebtoken"
import { config } from "../config/index.js"
import AppError from "../utils/errors/AppError.js"
import { StatusCodes } from "../utils/errors/errorTypes.js"
import asyncHandler from "./asyncHandler.js"
import prisma from "../config/database.js"

/**
 * Protect Routes - Verify JWT Token
 */
export const protect = asyncHandler(async (req, res, next) => {
  let token

  // Get token from header
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1]
  }

  if (!token) {
    throw new AppError("Not authorized to access this route", StatusCodes.UNAUTHORIZED)
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, config.jwt.secret)

    // Get user from database
    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
      },
    })

    if (!user) {
      throw new AppError("User no longer exists", StatusCodes.UNAUTHORIZED)
    }

    req.user = user
    next()
  } catch (error) {
    throw new AppError("Not authorized to access this route", StatusCodes.UNAUTHORIZED)
  }
})

/**
 * Restrict Routes to Specific Roles
 */
export const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      throw new AppError("You do not have permission to perform this action", StatusCodes.FORBIDDEN)
    }
    next()
  }
}
