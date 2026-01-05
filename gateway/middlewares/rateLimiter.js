const rateLimit = require("express-rate-limit")
const config = require("../config/services")

const createRateLimiter = (options = {}) => {
  return rateLimit({
    windowMs: options.windowMs || config.rateLimit.windowMs,
    max: options.max || config.rateLimit.max,
    message: {
      success: false,
      message: "Too many requests from this IP, please try again later",
    },
    standardHeaders: true,
    legacyHeaders: false,
    ...options,
  })
}

// Different rate limiters for different endpoints
const authLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 requests per window for auth endpoints
  skipSuccessfulRequests: true,
})

const apiLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 100,
})

module.exports = {
  createRateLimiter,
  authLimiter,
  apiLimiter,
}
