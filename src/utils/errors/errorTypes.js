/**
 * Predefined error types for common scenarios
 */
export const ErrorTypes = {
  VALIDATION_ERROR: "ValidationError",
  NOT_FOUND: "NotFoundError",
  UNAUTHORIZED: "UnauthorizedError",
  FORBIDDEN: "ForbiddenError",
  CONFLICT: "ConflictError",
  INTERNAL_SERVER: "InternalServerError",
  BAD_REQUEST: "BadRequestError",
  DATABASE_ERROR: "DatabaseError",
}

/**
 * HTTP Status Codes
 */
export const StatusCodes = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
}
