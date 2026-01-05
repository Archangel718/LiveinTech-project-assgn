import { StatusCodes } from "../utils/errors/errorTypes.js"

/**
 * Handle Prisma Errors
 */
const handlePrismaError = (err) => {
  let message = "Database error occurred"
  let statusCode = StatusCodes.INTERNAL_SERVER_ERROR

  if (err.code === "P2002") {
    // Unique constraint violation
    const field = err.meta?.target?.[0] || "field"
    message = `${field} already exists`
    statusCode = StatusCodes.CONFLICT
  } else if (err.code === "P2025") {
    // Record not found
    message = "Record not found"
    statusCode = StatusCodes.NOT_FOUND
  } else if (err.code === "P2003") {
    // Foreign key constraint violation
    message = "Related record not found"
    statusCode = StatusCodes.BAD_REQUEST
  } else if (err.code === "P2014") {
    // Required relation violation
    message = "Invalid relation data"
    statusCode = StatusCodes.BAD_REQUEST
  }

  return { message, statusCode }
}

/**
 * Handle JWT Errors
 */
const handleJWTError = () => ({
  message: "Invalid token. Please log in again",
  statusCode: StatusCodes.UNAUTHORIZED,
})

/**
 * Handle JWT Expired Error
 */
const handleJWTExpiredError = () => ({
  message: "Your token has expired. Please log in again",
  statusCode: StatusCodes.UNAUTHORIZED,
})

/**
 * Handle Validation Errors
 */
const handleValidationError = (err) => ({
  message: err.details?.map((detail) => detail.message).join(", ") || "Validation error",
  statusCode: StatusCodes.UNPROCESSABLE_ENTITY,
})

/**
 * Send Error Response in Development
 */
const sendErrorDev = (err, res) => {
  res.status(err.statusCode).json({
    status: err.status,
    error: err,
    message: err.message,
    stack: err.stack,
  })
}

/**
 * Send Error Response in Production
 */
const sendErrorProd = (err, res) => {
  // Operational, trusted error: send message to client
  if (err.isOperational) {
    res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
    })
  } else {
    // Programming or unknown error: don't leak error details
    console.error("ERROR 💥", err)
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
      status: "error",
      message: "Something went wrong!",
    })
  }
}

/**
 * Global Error Handler Middleware
 */
const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR
  err.status = err.status || "error"

  if (process.env.NODE_ENV === "development") {
    sendErrorDev(err, res)
  } else {
    const error = { ...err, message: err.message }

    // Handle Prisma errors
    if (err.code && err.code.startsWith("P")) {
      const { message, statusCode } = handlePrismaError(err)
      error.message = message
      error.statusCode = statusCode
      error.isOperational = true
    }

    // Handle JWT errors
    if (err.name === "JsonWebTokenError") {
      const { message, statusCode } = handleJWTError()
      error.message = message
      error.statusCode = statusCode
      error.isOperational = true
    }

    if (err.name === "TokenExpiredError") {
      const { message, statusCode } = handleJWTExpiredError()
      error.message = message
      error.statusCode = statusCode
      error.isOperational = true
    }

    // Handle Joi validation errors
    if (err.name === "ValidationError" && err.details) {
      const { message, statusCode } = handleValidationError(err)
      error.message = message
      error.statusCode = statusCode
      error.isOperational = true
    }

    sendErrorProd(error, res)
  }
}

/**
 * Handle 404 Not Found
 */
export const notFoundHandler = (req, res, next) => {
  const err = new Error(`Route ${req.originalUrl} not found`)
  err.statusCode = StatusCodes.NOT_FOUND
  err.isOperational = true
  next(err)
}

export default errorHandler
