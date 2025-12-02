import { productsAPI } from "./api"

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

const CART_KEY = "petshop_cart"

// En caché local
let productsCache: Product[] | null = null
let lastFetch = 0
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutos

export async function getProducts(): Promise<Product[]> {
  // Usar caché si está disponible y no expiró
  if (productsCache && Date.now() - lastFetch < CACHE_DURATION) {
    return productsCache
  }

  try {
    const products = await productsAPI.getAll()
    productsCache = products
    lastFetch = Date.now()
    return products
  } catch (error) {
    console.error("Error fetching products:", error)
    return productsCache || []
  }
}

export async function getProduct(id: string): Promise<Product | undefined> {
  const products = await getProducts()
  return products.find((p) => p.id === id)
}

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return []
  return JSON.parse(localStorage.getItem(CART_KEY) || "[]")
}

export function addToCart(productId: string, quantity: number): void {
  if (typeof window === "undefined") return
  const cart = getCart()
  const existingItem = cart.find((item) => item.productId === productId)

  if (existingItem) {
    existingItem.quantity += quantity
  } else {
    // Obtener el precio desde caché
    const product = productsCache?.find((p) => p.id === productId)
    const price = product?.price || 0
    cart.push({ productId, quantity, price })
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

export function invalidateProductsCache(): void {
  productsCache = null
  lastFetch = 0
}
