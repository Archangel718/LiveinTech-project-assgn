import prisma from "../config/database.js"
import AppError from "../utils/errors/AppError.js"
import { StatusCodes } from "../utils/errors/errorTypes.js"
import asyncHandler from "../middlewares/asyncHandler.js"

/**
 * @desc    Create a new order
 * @route   POST /api/orders
 * @access  Private
 */
export const createOrder = asyncHandler(async (req, res) => {
  const { items } = req.body
  const userId = req.user.id

  // Validate products and calculate total
  let total = 0
  const orderItems = []

  for (const item of items) {
    const product = await prisma.product.findUnique({
      where: { id: item.productId },
    })

    if (!product) {
      throw new AppError(`Product with ID ${item.productId} not found`, StatusCodes.NOT_FOUND)
    }

    if (product.stock < item.quantity) {
      throw new AppError(`Insufficient stock for product ${product.name}`, StatusCodes.BAD_REQUEST)
    }

    const itemTotal = product.price * item.quantity
    total += itemTotal

    orderItems.push({
      productId: product.id,
      quantity: item.quantity,
      price: product.price,
    })
  }

  // Create order with items in a transaction
  const order = await prisma.$transaction(async (tx) => {
    // Create order
    const newOrder = await tx.order.create({
      data: {
        userId,
        total,
        status: "pending",
        orderItems: {
          create: orderItems,
        },
      },
      include: {
        orderItems: {
          include: {
            product: true,
          },
        },
      },
    })

    // Update product stock
    for (const item of items) {
      await tx.product.update({
        where: { id: item.productId },
        data: {
          stock: {
            decrement: item.quantity,
          },
        },
      })
    }

    return newOrder
  })

  res.status(StatusCodes.CREATED).json({
    status: "success",
    message: "Order created successfully",
    data: { order },
  })
})

/**
 * @desc    Get all orders
 * @route   GET /api/orders
 * @access  Private/Admin
 */
export const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await prisma.order.findMany({
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      orderItems: {
        include: {
          product: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  })

  res.status(StatusCodes.OK).json({
    status: "success",
    results: orders.length,
    data: { orders },
  })
})

/**
 * @desc    Get user orders
 * @route   GET /api/orders/my-orders
 * @access  Private
 */
export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await prisma.order.findMany({
    where: { userId: req.user.id },
    include: {
      orderItems: {
        include: {
          product: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  })

  res.status(StatusCodes.OK).json({
    status: "success",
    results: orders.length,
    data: { orders },
  })
})

/**
 * @desc    Get order by ID
 * @route   GET /api/orders/:id
 * @access  Private
 */
export const getOrderById = asyncHandler(async (req, res) => {
  const { id } = req.params

  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      user: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      orderItems: {
        include: {
          product: true,
        },
      },
    },
  })

  if (!order) {
    throw new AppError("Order not found", StatusCodes.NOT_FOUND)
  }

  // Check if user owns the order or is admin
  if (order.userId !== req.user.id && req.user.role !== "admin") {
    throw new AppError("Not authorized to access this order", StatusCodes.FORBIDDEN)
  }

  res.status(StatusCodes.OK).json({
    status: "success",
    data: { order },
  })
})

/**
 * @desc    Update order status
 * @route   PATCH /api/orders/:id/status
 * @access  Private/Admin
 */
export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { id } = req.params
  const { status } = req.body

  const order = await prisma.order.update({
    where: { id },
    data: { status },
    include: {
      orderItems: {
        include: {
          product: true,
        },
      },
    },
  })

  res.status(StatusCodes.OK).json({
    status: "success",
    message: "Order status updated successfully",
    data: { order },
  })
})

/**
 * @desc    Cancel order
 * @route   DELETE /api/orders/:id
 * @access  Private
 */
export const cancelOrder = asyncHandler(async (req, res) => {
  const { id } = req.params

  const order = await prisma.order.findUnique({
    where: { id },
    include: { orderItems: true },
  })

  if (!order) {
    throw new AppError("Order not found", StatusCodes.NOT_FOUND)
  }

  // Check if user owns the order
  if (order.userId !== req.user.id && req.user.role !== "admin") {
    throw new AppError("Not authorized to cancel this order", StatusCodes.FORBIDDEN)
  }

  if (order.status !== "pending") {
    throw new AppError("Only pending orders can be cancelled", StatusCodes.BAD_REQUEST)
  }

  // Cancel order and restore stock in a transaction
  await prisma.$transaction(async (tx) => {
    // Update order status
    await tx.order.update({
      where: { id },
      data: { status: "cancelled" },
    })

    // Restore product stock
    for (const item of order.orderItems) {
      await tx.product.update({
        where: { id: item.productId },
        data: {
          stock: {
            increment: item.quantity,
          },
        },
      })
    }
  })

  res.status(StatusCodes.OK).json({
    status: "success",
    message: "Order cancelled successfully",
  })
})
