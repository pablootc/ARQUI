import express from "express"
import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"
import { JWT_SECRET, JWT_EXPIRY } from "../config/jwt.js"
import { getUserByEmail, createUser, getUserById } from "../database/db.js"
import { verifyToken } from "../middleware/auth.middleware.js"

const router = express.Router()

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Registrar un nuevo usuario
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password, name]
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               name:
 *                 type: string
 *     responses:
 *       201:
 *         description: Usuario registrado exitosamente
 *       400:
 *         description: Email ya existe o datos inválidos
 */
router.post("/register", (req, res) => {
  try {
    const { email, password, name } = req.body

    if (!email || !password || !name) {
      return res.status(400).json({ error: "Email, password y name son requeridos" })
    }

    if (getUserByEmail(email)) {
      return res.status(400).json({ error: "El email ya está registrado" })
    }

    const hashedPassword = bcrypt.hashSync(password, 10)
    const user = createUser(email, hashedPassword, name)

    const token = jwt.sign({ id: user.id, email: user.email, isAdmin: user.isAdmin }, JWT_SECRET, {
      expiresIn: JWT_EXPIRY,
    })

    res.status(201).json({ user, token })
  } catch (error) {
    res.status(500).json({ error: "Error en el registro" })
  }
})

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Iniciar sesión
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login exitoso
 *       401:
 *         description: Credenciales inválidas
 */
router.post("/login", (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ error: "Email y password son requeridos" })
    }

    const user = getUserByEmail(email)

    if (!user || !bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ error: "Credenciales inválidas" })
    }

    const token = jwt.sign({ id: user.id, email: user.email, isAdmin: user.isAdmin }, JWT_SECRET, {
      expiresIn: JWT_EXPIRY,
    })

    const { password: _, ...userWithoutPassword } = user
    res.json({ user: userWithoutPassword, token })
  } catch (error) {
    res.status(500).json({ error: "Error en el login" })
  }
})

/**
 * @swagger
 * /auth/profile:
 *   get:
 *     summary: Obtener perfil del usuario autenticado
 *     tags: [Auth]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Perfil del usuario
 *       401:
 *         description: No autorizado
 */
router.get("/profile", verifyToken, (req, res) => {
  try {
    const user = getUserById(req.user.id)
    const { password: _, ...userWithoutPassword } = user
    res.json(userWithoutPassword)
  } catch (error) {
    res.status(500).json({ error: "Error obteniendo perfil" })
  }
})

export default router
