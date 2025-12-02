import jwt from "jsonwebtoken"
import { JWT_SECRET } from "../config/jwt.js"

export function verifyToken(req, res, next) {
  const token = req.headers.authorization?.split(" ")[1]

  if (!token) {
    return res.status(401).json({ error: "Token no proporcionado" })
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    req.user = decoded
    next()
  } catch (error) {
    return res.status(401).json({ error: "Token inválido o expirado" })
  }
}

export function verifyAdmin(req, res, next) {
  verifyToken(req, res, () => {
    if (!req.user.isAdmin) {
      return res.status(403).json({ error: "Acceso denegado. Solo administradores" })
    }
    next()
  })
}
