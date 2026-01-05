import express from "express"
import {
  createOrder,
  getAllOrders,
  getMyOrders,
  getOrderById,
  updateOrderStatus,
  cancelOrder,
} from "../controllers/orderController.js"
import { protect, restrictTo } from "../middlewares/auth.js"
import validate from "../middlewares/validator.js"
import { createOrderSchema, updateOrderStatusSchema } from "../validations/orderValidation.js"

const router = express.Router()

// Protected routes
router.use(protect)

router.post("/", validate(createOrderSchema), createOrder)
router.get("/my-orders", getMyOrders)
router.get("/:id", getOrderById)
router.delete("/:id", cancelOrder)

// Admin only routes
router.get("/", restrictTo("admin"), getAllOrders)
router.patch("/:id/status", restrictTo("admin"), validate(updateOrderStatusSchema), updateOrderStatus)

export default router
