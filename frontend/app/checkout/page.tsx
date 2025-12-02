"use client"

import type React from "react"
import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { getCart, getProduct, clearCart } from "@/lib/products"
import { getCurrentUser } from "@/lib/auth"
import { checkoutAPI } from "@/lib/api"

export default function CheckoutPage() {
  const [cartItems, setCartItems] = useState<any[]>([])
  const [formData, setFormData] = useState({ name: "", email: "", address: "", cardNumber: "" })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [user, setUser] = useState<any>(null)
  const [validating, setValidating] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser) {
      window.location.href = "/login"
      return
    }
    setUser(currentUser)

    const loadCart = async () => {
      try {
        const cart = getCart()
        const items = await Promise.all(
          cart.map(async (item) => ({
            ...item,
            product: await getProduct(item.productId),
          })),
        )

        const validItems = items.filter((item) => item.product)

        if (validItems.length === 0) {
          router.push("/cart")
          return
        }

        setCartItems(validItems)
        setFormData((prev) => ({ ...prev, name: currentUser.name, email: currentUser.email }))

        // Validate cart with backend
        try {
          await checkoutAPI.validateCart(cart)
        } catch (err: any) {
          setError(err.message)
        }
      } catch (err) {
        console.error("Error loading cart:", err)
        router.push("/cart")
      } finally {
        setValidating(false)
      }
    }

    loadCart()
  }, [router])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)

    try {
      const cart = getCart()
      const result = await checkoutAPI.purchase(
        cart,
        {
          name: formData.name,
          email: formData.email,
          address: formData.address,
        },
        {
          cardNumber: formData.cardNumber,
        },
      )

      clearCart()
      // Store order in sessionStorage to display on success page
      if (typeof window !== "undefined") {
        sessionStorage.setItem("lastOrder", JSON.stringify(result.order))
      }
      router.push("/success")
    } catch (err: any) {
      setError(err.message || "Error realizando la compra")
    } finally {
      setLoading(false)
    }
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.1
  const total = subtotal + tax

  if (validating) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Validando carrito...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-white border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold">
              🐾
            </div>
            <h1 className="text-2xl font-bold text-primary">PetShop</h1>
          </Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold mb-8">Completar Compra</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && <div className="bg-destructive/10 text-destructive p-4 rounded-md">{error}</div>}

              <Card>
                <CardHeader>
                  <CardTitle>Información de Envío</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Nombre Completo</label>
                    <Input name="name" value={formData.name} onChange={handleInputChange} required />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Email</label>
                    <Input name="email" type="email" value={formData.email} onChange={handleInputChange} required />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Dirección</label>
                    <Input
                      name="address"
                      placeholder="Calle, número, apartamento"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Información de Pago</CardTitle>
                  <CardDescription>Ingresa los datos de tu tarjeta (esto es una simulación)</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Número de Tarjeta</label>
                    <Input
                      name="cardNumber"
                      placeholder="1234 5678 9012 3456"
                      value={formData.cardNumber}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium">Fecha Vencimiento</label>
                      <Input type="text" placeholder="MM/AA" required />
                    </div>
                    <div>
                      <label className="text-sm font-medium">CVV</label>
                      <Input type="text" placeholder="123" required />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="flex gap-4">
                <Link href="/cart" className="flex-1">
                  <Button variant="outline" className="w-full bg-transparent">
                    Volver
                  </Button>
                </Link>
                <Button type="submit" className="flex-1" disabled={loading}>
                  {loading ? "Procesando..." : "Completar Compra"}
                </Button>
              </div>
            </form>
          </div>

          <div>
            <Card>
              <CardHeader>
                <CardTitle>Resumen del Pedido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {cartItems.map((item) => (
                    <div key={item.productId} className="flex justify-between text-sm">
                      <span>
                        {item.product.name} x{item.quantity}
                      </span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t border-border pt-4 space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Impuestos</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span className="text-primary">${total.toFixed(2)}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
