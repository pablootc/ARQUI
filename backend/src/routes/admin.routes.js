import express from "express"
import { verifyAdmin } from "../middleware/auth.middleware.js"
import { getAllProducts, updateProduct, getProductById } from "../database/db.js"
import { notifyStockUpdate } from "../index.js"

const router = express.Router()

/**
 * @swagger
 * /admin/products:
 *   get:
 *     summary: Obtener todos los productos (admin)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de productos
 *       401:
 *         description: No autorizado
 *       403:
 *         description: No es administrador
 */
router.get("/products", verifyAdmin, (req, res) => {
  try {
    const products = getAllProducts()
    res.json(products)
  } catch (error) {
    res.status(500).json({ error: "Error obteniendo productos" })
  }
})

/**
 * @swagger
 * /admin/products/{id}:
 *   put:
 *     summary: Actualizar un producto
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               price:
 *                 type: number
 *               stock:
 *                 type: number
 *               description:
 *                 type: string
 *     responses:
 *       200:
 *         description: Producto actualizado
 *       403:
 *         description: No es administrador
 *       404:
 *         description: Producto no encontrado
 */
router.put("/products/:id", verifyAdmin, (req, res) => {
  try {
    const product = getProductById(req.params.id)
    if (!product) {
      return res.status(404).json({ error: "Producto no encontrado" })
    }

    const { name, price, stock, description } = req.body
    const updates = {}

    if (name !== undefined) updates.name = name
    if (price !== undefined) updates.price = price
    if (stock !== undefined) updates.stock = stock
    if (description !== undefined) updates.description = description

    const updated = updateProduct(req.params.id, updates)

    // Notify clients of stock update
    notifyStockUpdate(updated)

    res.json(updated)
  } catch (error) {
    res.status(500).json({ error: "Error actualizando producto" })
  }
})

export default router
