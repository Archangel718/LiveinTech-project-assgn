const errorHandler = (err, req, res, next) => {
  console.error("[Gateway Error]:", err)

  // Handle proxy errors
  if (err.code === "ECONNREFUSED") {
    return res.status(503).json({
      success: false,
      message: "Service temporarily unavailable",
      error: process.env.NODE_ENV === "development" ? err.message : undefined,
    })
  }

  // Handle timeout errors
  if (err.code === "ETIMEDOUT") {
    return res.status(504).json({
      success: false,
      message: "Gateway timeout",
      error: process.env.NODE_ENV === "development" ? err.message : undefined,
    })
  }

  // Default error
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal gateway error",
    error: process.env.NODE_ENV === "development" ? err.stack : undefined,
  })
}

module.exports = errorHandler
