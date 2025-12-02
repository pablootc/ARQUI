import express from "express"
import cors from "cors"
import { WebSocketServer } from "ws"
import { createServer } from "http"
import swaggerJsdoc from "swagger-jsdoc"
import swaggerUi from "swagger-ui-express"
import authRoutes from "./routes/auth.routes.js"
import productRoutes from "./routes/products.routes.js"
import adminRoutes from "./routes/admin.routes.js"
import checkoutRoutes from "./routes/checkout.routes.js"
import { initializeDatabase } from "./database/db.js"

const app = express()
const server = createServer(app)

// Middleware
app.use(cors())
app.use(express.json())

// Initialize database
initializeDatabase()

// Swagger configuration
const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Pet Shop API",
      version: "1.0.0",
      description: "API REST para tienda de mascotas online con autenticación JWT",
    },
    servers: [
      {
        url: "http://localhost:3001/api",
        description: "Development server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
  },
  apis: ["./src/routes/*.js"],
}

const swaggerSpec = swaggerJsdoc(swaggerOptions)
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec))

// Routes
app.use("/api/auth", authRoutes)
app.use("/api/products", productRoutes)
app.use("/api/admin", adminRoutes)
app.use("/api/checkout", checkoutRoutes)

// WebSocket setup
const wss = new WebSocketServer({ server })

const clients = new Set()

wss.on("connection", (ws) => {
  console.log("New WebSocket client connected")
  clients.add(ws)

  ws.on("close", () => {
    clients.delete(ws)
    console.log("Client disconnected")
  })

  ws.on("error", (error) => {
    console.error("WebSocket error:", error)
  })
})

// Función para notificar cambios de stock a todos los clientes
export function notifyStockUpdate(product) {
  const message = JSON.stringify({
    type: "stock_update",
    product: product,
  })

  clients.forEach((client) => {
    if (client.readyState === 1) {
      client.send(message)
    }
  })
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Pet Shop API is running" })
})

const PORT = process.env.PORT || 3001
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
  console.log(`Swagger docs available at http://localhost:${PORT}/api-docs`)
})
