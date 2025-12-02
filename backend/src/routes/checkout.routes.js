import express from "express"
import { verifyToken } from "../middleware/auth.middleware.js"
import { checkStockAvailability, reduceStock, getProductById } from "../database/db.js"
import { v4 as uuidv4 } from "uuid"

const router = express.Router()

const orders = []

/**
 * @swagger
 * /checkout/validate:
 *   post:
 *     summary: Validar carrito antes de comprar
 *     tags: [Checkout]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [items]
 *             properties:
 *               items:
 *                 type: array
 *     responses:
 *       200:
 *         description: Carrito válido
 *       400:
 *         description: Stock insuficiente
 */
router.post("/validate", verifyToken, (req, res) => {
  try {
    const { items } = req.body

    if (!items || items.length === 0) {
      return res.status(400).json({ error: "Carrito vacío" })
    }

    // Check stock availability
    const isAvailable = checkStockAvailability(items)

    if (!isAvailable) {
      return res.status(400).json({ error: "Stock insuficiente para algunos productos" })
    }

    // Calculate total
    let total = 0
    for (const item of items) {
      const product = getProductById(item.productId)
      if (product) {
        total += product.price * item.quantity
      }
    }

    res.json({
      valid: true,
      total: Number.parseFloat(total.toFixed(2)),
      tax: Number.parseFloat((total * 0.1).toFixed(2)),
    })
  } catch (error) {
    res.status(500).json({ error: "Error validando carrito" })
  }
})

/**
 * @swagger
 * /checkout/purchase:
 *   post:
 *     summary: Realizar compra
 *     tags: [Checkout]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [items, shipping, payment]
 *             properties:
 *               items:
 *                 type: array
 *               shipping:
 *                 type: object
 *               payment:
 *                 type: object
 *     responses:
 *       201:
 *         description: Compra realizada exitosamente
 *       400:
 *         description: Error en la compra
 */
router.post("/purchase", verifyToken, (req, res) => {
  try {
    const { items, shipping, payment } = req.body

    if (!items || items.length === 0) {
      return res.status(400).json({ error: "Carrito vacío" })
    }

    // Final stock validation
    if (!checkStockAvailability(items)) {
      return res.status(400).json({ error: "Stock insuficiente" })
    }

    // Reduce stock for all items
    for (const item of items) {
      const success = reduceStock(item.productId, item.quantity)
      if (!success) {
        return res.status(400).json({ error: "Error reduciendo stock" })
      }
    }

    // Calculate total
    let total = 0
    for (const item of items) {
      const product = getProductById(item.productId)
      if (product) {
        total += product.price * item.quantity
      }
    }

    const tax = total * 0.1
    const finalTotal = total + tax

    const order = {
      id: uuidv4(),
      userId: req.user.id,
      items,
      shipping,
      payment: { ...payment, cardNumber: `****${payment.cardNumber.slice(-4)}` },
      subtotal: Number.parseFloat(total.toFixed(2)),
      tax: Number.parseFloat(tax.toFixed(2)),
      total: Number.parseFloat(finalTotal.toFixed(2)),
      status: "completed",
      createdAt: new Date().toISOString(),
    }

    orders.push(order)

    res.status(201).json({
      success: true,
      order,
    })
  } catch (error) {
    console.error("Error en compra:", error)
    res.status(500).json({ error: "Error realizando compra" })
  }
})

export default router
