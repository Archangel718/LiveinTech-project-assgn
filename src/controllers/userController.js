import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import prisma from "../config/database.js"
import { config } from "../config/index.js"
import AppError from "../utils/errors/AppError.js"
import { StatusCodes } from "../utils/errors/errorTypes.js"
import asyncHandler from "../middlewares/asyncHandler.js"

/**
 * Generate JWT Token
 */
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, config.jwt.secret, {
    expiresIn: config.jwt.expiresIn,
  })
}

/**
 * @desc    Register a new user
 * @route   POST /api/users/register
 * @access  Public
 */
export const register = asyncHandler(async (req, res) => {
  const { email, password, name, role } = req.body

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10)

  // Create user
  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      name,
      role: role || "user",
    },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      createdAt: true,
    },
  })

  // Generate token
  const token = generateToken(user.id)

  res.status(StatusCodes.CREATED).json({
    status: "success",
    message: "User registered successfully",
    data: { user, token },
  })
})

/**
 * @desc    Login user
 * @route   POST /api/users/login
 * @access  Public
 */
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body

  // Find user
  const user = await prisma.user.findUnique({
    where: { email },
  })

  if (!user) {
    throw new AppError("Invalid credentials", StatusCodes.UNAUTHORIZED)
  }

  // Check password
  const isPasswordValid = await bcrypt.compare(password, user.password)

  if (!isPasswordValid) {
    throw new AppError("Invalid credentials", StatusCodes.UNAUTHORIZED)
  }

  // Generate token
  const token = generateToken(user.id)

  res.status(StatusCodes.OK).json({
    status: "success",
    message: "Login successful",
    data: {
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
      token,
    },
  })
})

/**
 * @desc    Get all users
 * @route   GET /api/users
 * @access  Private/Admin
 */
export const getAllUsers = asyncHandler(async (req, res) => {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
  })

  res.status(StatusCodes.OK).json({
    status: "success",
    results: users.length,
    data: { users },
  })
})

/**
 * @desc    Get user by ID
 * @route   GET /api/users/:id
 * @access  Private
 */
export const getUserById = asyncHandler(async (req, res) => {
  const { id } = req.params

  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
  })

  if (!user) {
    throw new AppError("User not found", StatusCodes.NOT_FOUND)
  }

  res.status(StatusCodes.OK).json({
    status: "success",
    data: { user },
  })
})

/**
 * @desc    Update user
 * @route   PATCH /api/users/:id
 * @access  Private
 */
export const updateUser = asyncHandler(async (req, res) => {
  const { id } = req.params
  const { email, name, role } = req.body

  const user = await prisma.user.update({
    where: { id },
    data: {
      ...(email && { email }),
      ...(name && { name }),
      ...(role && { role }),
    },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      updatedAt: true,
    },
  })

  res.status(StatusCodes.OK).json({
    status: "success",
    message: "User updated successfully",
    data: { user },
  })
})

/**
 * @desc    Delete user
 * @route   DELETE /api/users/:id
 * @access  Private/Admin
 */
export const deleteUser = asyncHandler(async (req, res) => {
  const { id } = req.params

  await prisma.user.delete({
    where: { id },
  })

  res.status(StatusCodes.NO_CONTENT).json({
    status: "success",
    message: "User deleted successfully",
  })
})

/**
 * @desc    Get current user profile
 * @route   GET /api/users/me
 * @access  Private
 */
export const getMe = asyncHandler(async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.user.id },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      createdAt: true,
    },
  })

  res.status(StatusCodes.OK).json({
    status: "success",
    data: { user },
  })
})
