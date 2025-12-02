export interface User {
  id: string
  email: string
  name: string
  isAdmin: boolean
}

export interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
}

const USERS_KEY = "petshop_users"
const CURRENT_USER_KEY = "petshop_current_user"

// Initialize with default admin user
function initializeUsers() {
  if (typeof window === "undefined") return
  const existing = localStorage.getItem(USERS_KEY)
  if (!existing) {
    const defaultUsers = [
      { id: "1", email: "admin@petshop.com", password: "admin123", name: "Administrador", isAdmin: true },
      { id: "2", email: "user@petshop.com", password: "user123", name: "Usuario", isAdmin: false },
    ]
    localStorage.setItem(USERS_KEY, JSON.stringify(defaultUsers))
  }
}

export function login(email: string, password: string): User | null {
  if (typeof window === "undefined") return null
  initializeUsers()
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]")
  const user = users.find((u: any) => u.email === email && u.password === password)

  if (user) {
    const { password, ...userWithoutPassword } = user
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPassword))
    return userWithoutPassword
  }
  return null
}

export function register(email: string, password: string, name: string): User | null {
  if (typeof window === "undefined") return null
  initializeUsers()
  const users = JSON.parse(localStorage.getItem(USERS_KEY) || "[]")

  if (users.find((u: any) => u.email === email)) {
    throw new Error("El email ya está registrado")
  }

  const newUser = {
    id: Date.now().toString(),
    email,
    password,
    name,
    isAdmin: false,
  }

  users.push(newUser)
  localStorage.setItem(USERS_KEY, JSON.stringify(users))

  const { password: _, ...userWithoutPassword } = newUser
  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(userWithoutPassword))
  return userWithoutPassword
}

export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null
  const user = localStorage.getItem(CURRENT_USER_KEY)
  return user ? JSON.parse(user) : null
}

export function logout() {
  if (typeof window === "undefined") return
  localStorage.removeItem(CURRENT_USER_KEY)
}
