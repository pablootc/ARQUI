import { authAPI, getToken } from "./api"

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

const CURRENT_USER_KEY = "petshop_current_user"

export async function login(email: string, password: string): Promise<User | null> {
  try {
    const user = await authAPI.login(email, password)
    if (typeof window !== "undefined") {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))
    }
    return user
  } catch (error) {
    console.error("Login error:", error)
    return null
  }
}

export async function register(email: string, password: string, name: string): Promise<User | null> {
  try {
    const user = await authAPI.register(email, password, name)
    if (typeof window !== "undefined") {
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user))
    }
    return user
  } catch (error) {
    console.error("Register error:", error)
    throw error
  }
}

export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null
  const user = localStorage.getItem(CURRENT_USER_KEY)
  return user ? JSON.parse(user) : null
}

export function logout() {
  if (typeof window === "undefined") return
  authAPI.logout()
  localStorage.removeItem(CURRENT_USER_KEY)
}

export function isUserLoggedIn(): boolean {
  return getToken() !== null && getCurrentUser() !== null
}
