import express from "express"
import {
  register,
  login,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getMe,
} from "../controllers/userController.js"
import { protect, restrictTo } from "../middlewares/auth.js"
import validate from "../middlewares/validator.js"
import { createUserSchema, updateUserSchema, loginSchema } from "../validations/userValidation.js"

const router = express.Router()

// Public routes
router.post("/register", validate(createUserSchema), register)
router.post("/login", validate(loginSchema), login)

// Protected routes
router.use(protect)
router.get("/me", getMe)

// Admin only routes
router.get("/", restrictTo("admin"), getAllUsers)
router
  .route("/:id")
  .get(getUserById)
  .patch(validate(updateUserSchema), updateUser)
  .delete(restrictTo("admin"), deleteUser)

export default router
