import fs from "fs"
import path from "path"
import { fileURLToPath } from "url"
import { v4 as uuidv4 } from "uuid"
import bcrypt from "bcryptjs"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const dbDir = path.join(__dirname, "../../data")
const usersFile = path.join(dbDir, "users.json")
const productsFile = path.join(dbDir, "products.json")

// Ensure data directory exists
function ensureDataDir() {
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true })
  }
}

// Initialize database with default data
export function initializeDatabase() {
  ensureDataDir()

  // Initialize users
  if (!fs.existsSync(usersFile)) {
    const adminId = uuidv4()
    const userId = uuidv4()

    const defaultUsers = [
      {
        id: adminId,
        email: "admin@petshop.com",
        password: bcrypt.hashSync("admin123", 10),
        name: "Administrador",
        isAdmin: true,
      },
      {
        id: userId,
        email: "user@petshop.com",
        password: bcrypt.hashSync("user123", 10),
        name: "Usuario",
        isAdmin: false,
      },
    ]
    fs.writeFileSync(usersFile, JSON.stringify(defaultUsers, null, 2))
  }

  // Initialize products
  if (!fs.existsSync(productsFile)) {
    const defaultProducts = [
      {
        id: "1",
        name: "Alimento Premium para Perros",
        category: "Alimentos",
        price: 45.99,
        description: "Alimento de alta calidad con ingredientes naturales",
        image: "/dog-food-bag-premium.jpg",
        stock: 25,
      },
      {
        id: "2",
        name: "Juguete Pelota para Perros",
        category: "Juguetes",
        price: 12.99,
        description: "Pelota resistente y segura para masticar",
        image: "/dog-toy-ball.jpg",
        stock: 40,
      },
      {
        id: "3",
        name: "Correa Ajustable Gatos",
        category: "Accesorios",
        price: 18.5,
        description: "Correa de seguridad ajustable para gatos",
        image: "/cat-harness-leash.jpg",
        stock: 15,
      },
      {
        id: "4",
        name: "Arena para Gatos Premium",
        category: "Accesorios",
        price: 22.99,
        description: "Arena aglomerante de larga duración sin olor",
        image: "/cat-litter-box.jpg",
        stock: 30,
      },
      {
        id: "5",
        name: "Alimento para Gatos Adultos",
        category: "Alimentos",
        price: 38.5,
        description: "Fórmula balanceada para gatos adultos",
        image: "/cat-food-can.jpg",
        stock: 22,
      },
      {
        id: "6",
        name: "Cama para Mascotas",
        category: "Accesorios",
        price: 59.99,
        description: "Cama cómoda y acogedora para tu mascota",
        image: "/pet-bed-cozy.jpg",
        stock: 10,
      },
      {
        id: "7",
        name: "Collar Deportivo para Perros",
        category: "Accesorios",
        price: 24.99,
        description: "Collar resistente al agua con reflectante",
        image: "/dog-collar-sport.jpg",
        stock: 35,
      },
      {
        id: "8",
        name: "Snacks Dentales para Perros",
        category: "Juguetes",
        price: 14.99,
        description: "Snacks que limpian los dientes de tu perro",
        image: "/dog-dental-treats.jpg",
        stock: 50,
      },
    ]
    fs.writeFileSync(productsFile, JSON.stringify(defaultProducts, null, 2))
  }
}

// User operations
export function getAllUsers() {
  return JSON.parse(fs.readFileSync(usersFile, "utf8"))
}

export function getUserByEmail(email) {
  const users = getAllUsers()
  return users.find((u) => u.email === email)
}

export function getUserById(id) {
  const users = getAllUsers()
  return users.find((u) => u.id === id)
}

export function createUser(email, hashedPassword, name) {
  const users = getAllUsers()
  const newUser = {
    id: uuidv4(),
    email,
    password: hashedPassword,
    name,
    isAdmin: false,
  }
  users.push(newUser)
  fs.writeFileSync(usersFile, JSON.stringify(users, null, 2))
  const { password, ...userWithoutPassword } = newUser
  return userWithoutPassword
}

// Product operations
export function getAllProducts() {
  return JSON.parse(fs.readFileSync(productsFile, "utf8"))
}

export function getProductById(id) {
  const products = getAllProducts()
  return products.find((p) => p.id === id)
}

export function updateProduct(id, updates) {
  const products = getAllProducts()
  const index = products.findIndex((p) => p.id === id)
  if (index !== -1) {
    products[index] = { ...products[index], ...updates }
    fs.writeFileSync(productsFile, JSON.stringify(products, null, 2))
    return products[index]
  }
  return null
}

export function reduceStock(id, quantity) {
  const product = getProductById(id)
  if (!product) return false

  if (product.stock < quantity) {
    return false
  }

  updateProduct(id, { stock: product.stock - quantity })
  return true
}

export function checkStockAvailability(items) {
  const products = getAllProducts()
  for (const item of items) {
    const product = products.find((p) => p.id === item.productId)
    if (!product || product.stock < item.quantity) {
      return false
    }
  }
  return true
}
