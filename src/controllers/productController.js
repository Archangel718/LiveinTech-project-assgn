import prisma from "../config/database.js"
import AppError from "../utils/errors/AppError.js"
import { StatusCodes } from "../utils/errors/errorTypes.js"
import asyncHandler from "../middlewares/asyncHandler.js"

/**
 * @desc    Create a new product
 * @route   POST /api/products
 * @access  Private/Admin
 */
export const createProduct = asyncHandler(async (req, res) => {
  const { name, description, price, stock, category } = req.body

  const product = await prisma.product.create({
    data: {
      name,
      description,
      price,
      stock,
      category,
    },
  })

  res.status(StatusCodes.CREATED).json({
    status: "success",
    message: "Product created successfully",
    data: { product },
  })
})

/**
 * @desc    Get all products
 * @route   GET /api/products
 * @access  Public
 */
export const getAllProducts = asyncHandler(async (req, res) => {
  const { category, minPrice, maxPrice } = req.query

  const where = {}

  if (category) {
    where.category = category
  }

  if (minPrice || maxPrice) {
    where.price = {}
    if (minPrice) where.price.gte = Number.parseFloat(minPrice)
    if (maxPrice) where.price.lte = Number.parseFloat(maxPrice)
  }

  const products = await prisma.product.findMany({
    where,
    orderBy: { createdAt: "desc" },
  })

  res.status(StatusCodes.OK).json({
    status: "success",
    results: products.length,
    data: { products },
  })
})

/**
 * @desc    Get product by ID
 * @route   GET /api/products/:id
 * @access  Public
 */
export const getProductById = asyncHandler(async (req, res) => {
  const { id } = req.params

  const product = await prisma.product.findUnique({
    where: { id },
  })

  if (!product) {
    throw new AppError("Product not found", StatusCodes.NOT_FOUND)
  }

  res.status(StatusCodes.OK).json({
    status: "success",
    data: { product },
  })
})

/**
 * @desc    Update product
 * @route   PATCH /api/products/:id
 * @access  Private/Admin
 */
export const updateProduct = asyncHandler(async (req, res) => {
  const { id } = req.params
  const { name, description, price, stock, category } = req.body

  const product = await prisma.product.update({
    where: { id },
    data: {
      ...(name && { name }),
      ...(description !== undefined && { description }),
      ...(price && { price }),
      ...(stock !== undefined && { stock }),
      ...(category && { category }),
    },
  })

  res.status(StatusCodes.OK).json({
    status: "success",
    message: "Product updated successfully",
    data: { product },
  })
})

/**
 * @desc    Delete product
 * @route   DELETE /api/products/:id
 * @access  Private/Admin
 */
export const deleteProduct = asyncHandler(async (req, res) => {
  const { id } = req.params

  await prisma.product.delete({
    where: { id },
  })

  res.status(StatusCodes.NO_CONTENT).json({
    status: "success",
    message: "Product deleted successfully",
  })
})
