import { StatusCodes } from "../utils/errors/errorTypes.js"

/**
 * Validation Middleware Factory
 * Validates request data against a Joi schema
 */
const validate = (schema) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req.body, {
      abortEarly: false,
      stripUnknown: true,
    })

    if (error) {
      const errorMessage = error.details.map((detail) => detail.message).join(", ")
      return res.status(StatusCodes.UNPROCESSABLE_ENTITY).json({
        status: "fail",
        message: "Validation error",
        errors: error.details.map((detail) => ({
          field: detail.path.join("."),
          message: detail.message,
        })),
      })
    }

    req.body = value
    next()
  }
}

export default validate
