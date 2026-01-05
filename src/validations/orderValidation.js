import Joi from "joi"

export const createOrderSchema = Joi.object({
  items: Joi.array()
    .items(
      Joi.object({
        productId: Joi.string().required(),
        quantity: Joi.number().integer().positive().required(),
      }),
    )
    .min(1)
    .required()
    .messages({
      "array.min": "At least one item is required",
      "any.required": "Items are required",
    }),
})

export const updateOrderStatusSchema = Joi.object({
  status: Joi.string().valid("pending", "processing", "shipped", "delivered", "cancelled").required().messages({
    "any.required": "Status is required",
    "any.only": "Invalid status value",
  }),
})
