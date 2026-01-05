import Joi from "joi"

export const createUserSchema = Joi.object({
  email: Joi.string().email().required().messages({
    "string.email": "Please provide a valid email",
    "any.required": "Email is required",
  }),
  password: Joi.string().min(6).required().messages({
    "string.min": "Password must be at least 6 characters long",
    "any.required": "Password is required",
  }),
  name: Joi.string().required().messages({
    "any.required": "Name is required",
  }),
  role: Joi.string().valid("user", "admin").default("user"),
})

export const updateUserSchema = Joi.object({
  email: Joi.string().email().messages({
    "string.email": "Please provide a valid email",
  }),
  name: Joi.string(),
  role: Joi.string().valid("user", "admin"),
})

export const loginSchema = Joi.object({
  email: Joi.string().email().required().messages({
    "string.email": "Please provide a valid email",
    "any.required": "Email is required",
  }),
  password: Joi.string().required().messages({
    "any.required": "Password is required",
  }),
})
