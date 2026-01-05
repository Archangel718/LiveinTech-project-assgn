/**
 * Async Handler Wrapper
 * Catches errors in async route handlers and passes them to error middleware
 */
const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next)
  }
}

export default asyncHandler
