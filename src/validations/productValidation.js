import Joi from "joi"

export const createProductSchema = Joi.object({
  name: Joi.string().required().messages({
    "any.required": "Product name is required",
  }),
  description: Joi.string().allow("").optional(),
  price: Joi.number().positive().required().messages({
    "number.positive": "Price must be a positive number",
    "any.required": "Price is required",
  }),
  stock: Joi.number().integer().min(0).default(0).messages({
    "number.min": "Stock cannot be negative",
  }),
  category: Joi.string().required().messages({
    "any.required": "Category is required",
  }),
})

export const updateProductSchema = Joi.object({
  name: Joi.string(),
  description: Joi.string().allow(""),
  price: Joi.number().positive().messages({
    "number.positive": "Price must be a positive number",
  }),
  stock: Joi.number().integer().min(0).messages({
    "number.min": "Stock cannot be negative",
  }),
  category: Joi.string(),
})
