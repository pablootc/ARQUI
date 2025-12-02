export interface Product {
  id: string
  name: string
  category: string
  price: number
  description: string
  image: string
  stock: number
}

export interface CartItem {
  productId: string
  quantity: number
  price: number
}

const PRODUCTS_KEY = "petshop_products"
const CART_KEY = "petshop_cart"

const DEFAULT_PRODUCTS: Product[] = [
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
    category: "Alimentos",
    price: 14.99,
    description: "Snacks que limpian los dientes de tu perro",
    image: "/dog-dental-treats.jpg",
    stock: 50,
  },
]

function initializeProducts() {
  if (typeof window === "undefined") return
  const existing = localStorage.getItem(PRODUCTS_KEY)
  if (!existing) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(DEFAULT_PRODUCTS))
  }
}

export function getProducts(): Product[] {
  if (typeof window === "undefined") return DEFAULT_PRODUCTS
  initializeProducts()
  return JSON.parse(localStorage.getItem(PRODUCTS_KEY) || JSON.stringify(DEFAULT_PRODUCTS))
}

export function getProduct(id: string): Product | undefined {
  return getProducts().find((p) => p.id === id)
}

export function updateProduct(id: string, updates: Partial<Product>): void {
  if (typeof window === "undefined") return
  const products = getProducts()
  const index = products.findIndex((p) => p.id === id)
  if (index !== -1) {
    products[index] = { ...products[index], ...updates }
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products))
  }
}

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return []
  return JSON.parse(localStorage.getItem(CART_KEY) || "[]")
}

export function addToCart(productId: string, quantity: number): void {
  if (typeof window === "undefined") return
  const products = getProducts()
  const product = products.find((p) => p.id === productId)
  if (!product) return

  const cart = getCart()
  const existingItem = cart.find((item) => item.productId === productId)

  if (existingItem) {
    existingItem.quantity += quantity
  } else {
    cart.push({ productId, quantity, price: product.price })
  }

  localStorage.setItem(CART_KEY, JSON.stringify(cart))
}

export function removeFromCart(productId: string): void {
  if (typeof window === "undefined") return
  const cart = getCart()
  const filtered = cart.filter((item) => item.productId !== productId)
  localStorage.setItem(CART_KEY, JSON.stringify(filtered))
}

export function updateCartItem(productId: string, quantity: number): void {
  if (typeof window === "undefined") return
  const cart = getCart()
  const item = cart.find((i) => i.productId === productId)
  if (item) {
    if (quantity <= 0) {
      removeFromCart(productId)
    } else {
      item.quantity = quantity
      localStorage.setItem(CART_KEY, JSON.stringify(cart))
    }
  }
}

export function clearCart(): void {
  if (typeof window === "undefined") return
  localStorage.removeItem(CART_KEY)
}
