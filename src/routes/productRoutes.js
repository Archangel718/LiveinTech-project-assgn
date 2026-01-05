import express from "express"
import {
  createProduct,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js"
import { protect, restrictTo } from "../middlewares/auth.js"
import validate from "../middlewares/validator.js"
import { createProductSchema, updateProductSchema } from "../validations/productValidation.js"

const router = express.Router()

// Public routes
router.get("/", getAllProducts)
router.get("/:id", getProductById)

// Protected admin routes
router.use(protect, restrictTo("admin"))
router.post("/", validate(createProductSchema), createProduct)
router.route("/:id").patch(validate(updateProductSchema), updateProduct).delete(deleteProduct)

export default router
