import express from "express"
import { getAllProducts, getProductById } from "../database/db.js"

const router = express.Router()

/**
 * @swagger
 * /products:
 *   get:
 *     summary: Obtener todos los productos
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: Lista de productos
 */
router.get("/", (req, res) => {
  try {
    const products = getAllProducts()
    res.json(products)
  } catch (error) {
    res.status(500).json({ error: "Error obteniendo productos" })
  }
})

/**
 * @swagger
 * /products/{id}:
 *   get:
 *     summary: Obtener un producto por ID
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Producto encontrado
 *       404:
 *         description: Producto no encontrado
 */
router.get("/:id", (req, res) => {
  try {
    const product = getProductById(req.params.id)
    if (!product) {
      return res.status(404).json({ error: "Producto no encontrado" })
    }
    res.json(product)
  } catch (error) {
    res.status(500).json({ error: "Error obteniendo producto" })
  }
})

export default router
