const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"

// Almacenar token en localStorage
const getToken = () => {
  if (typeof window === "undefined") return null
  return localStorage.getItem("auth_token")
}

const setToken = (token: string) => {
  if (typeof window === "undefined") return
  localStorage.setItem("auth_token", token)
}

const removeToken = () => {
  if (typeof window === "undefined") return
  localStorage.removeItem("auth_token")
}

// Headers con autenticación
const getHeaders = (includeAuth = true) => {
  const headers: any = {
    "Content-Type": "application/json",
  }

  if (includeAuth) {
    const token = getToken()
    if (token) {
      headers.Authorization = `Bearer ${token}`
    }
  }

  return headers
}

// AUTH API
export const authAPI = {
  async register(email: string, password: string, name: string) {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: "POST",
      headers: getHeaders(false),
      body: JSON.stringify({ email, password, name }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || "Error en registro")
    }

    const data = await response.json()
    setToken(data.token)
    return data.user
  },

  async login(email: string, password: string) {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: "POST",
      headers: getHeaders(false),
      body: JSON.stringify({ email, password }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || "Error en login")
    }

    const data = await response.json()
    setToken(data.token)
    return data.user
  },

  async getProfile() {
    const response = await fetch(`${API_BASE_URL}/auth/profile`, {
      method: "GET",
      headers: getHeaders(true),
    })

    if (!response.ok) {
      throw new Error("Error obteniendo perfil")
    }

    return response.json()
  },

  logout() {
    removeToken()
  },
}

// PRODUCTS API
export const productsAPI = {
  async getAll() {
    const response = await fetch(`${API_BASE_URL}/products`, {
      method: "GET",
      headers: getHeaders(false),
    })

    if (!response.ok) {
      throw new Error("Error obteniendo productos")
    }

    return response.json()
  },

  async getById(id: string) {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
      method: "GET",
      headers: getHeaders(false),
    })

    if (!response.ok) {
      throw new Error("Producto no encontrado")
    }

    return response.json()
  },
}

// ADMIN API
export const adminAPI = {
  async getProducts() {
    const response = await fetch(`${API_BASE_URL}/admin/products`, {
      method: "GET",
      headers: getHeaders(true),
    })

    if (!response.ok) {
      throw new Error("Error obteniendo productos")
    }

    return response.json()
  },

  async updateProduct(id: string, updates: any) {
    const response = await fetch(`${API_BASE_URL}/admin/products/${id}`, {
      method: "PUT",
      headers: getHeaders(true),
      body: JSON.stringify(updates),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || "Error actualizando producto")
    }

    return response.json()
  },
}

// CHECKOUT API
export const checkoutAPI = {
  async validateCart(items: any[]) {
    const response = await fetch(`${API_BASE_URL}/checkout/validate`, {
      method: "POST",
      headers: getHeaders(true),
      body: JSON.stringify({ items }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || "Error validando carrito")
    }

    return response.json()
  },

  async purchase(items: any[], shipping: any, payment: any) {
    const response = await fetch(`${API_BASE_URL}/checkout/purchase`, {
      method: "POST",
      headers: getHeaders(true),
      body: JSON.stringify({ items, shipping, payment }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || "Error en la compra")
    }

    return response.json()
  },
}

export { getToken, setToken, removeToken }
