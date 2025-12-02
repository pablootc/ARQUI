"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { getCart, removeFromCart, updateCartItem, getProduct } from "@/lib/products"
import { getCurrentUser, logout } from "@/lib/auth"
import { Trash2, LogOut, Settings } from "lucide-react"

export default function CartPage() {
  const [cartItems, setCartItems] = useState<any[]>([])
  const [user, setUser] = useState<any>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const currentUser = getCurrentUser()
    if (!currentUser) {
      window.location.href = "/login"
      return
    }
    setUser(currentUser)
    loadCart()
  }, [])

  const loadCart = () => {
    const cart = getCart()
    const items = cart
      .map((item) => ({
        ...item,
        product: getProduct(item.productId),
      }))
      .filter((item) => item.product)
    setCartItems(items)
  }

  if (!mounted) return null

  const handleRemove = (productId: string) => {
    removeFromCart(productId)
    loadCart()
  }

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity > 0) {
      updateCartItem(productId, quantity)
      loadCart()
    }
  }

  const handleLogout = () => {
    logout()
    setUser(null)
    window.location.href = "/"
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.1
  const total = subtotal + tax

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-white border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold">
              🐾
            </div>
            <h1 className="text-2xl font-bold text-primary">PetShop</h1>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/catalog">
              <Button variant="outline" size="sm">
                Catálogo
              </Button>
            </Link>
            {user?.isAdmin && (
              <Link href="/admin">
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  <Settings className="w-4 h-4" />
                  Admin
                </Button>
              </Link>
            )}
            <Button onClick={handleLogout} size="sm" variant="ghost" className="gap-2">
              <LogOut className="w-4 h-4" />
              Salir
            </Button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold mb-8">Mi Carrito</h2>

        {cartItems.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground text-lg mb-4">Tu carrito está vacío</p>
              <Link href="/catalog">
                <Button>Continuar comprando</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item) => (
                <Card key={item.productId}>
                  <CardContent className="py-4">
                    <div className="flex gap-4">
                      <div className="w-24 h-24 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={item.product.image || "/placeholder.svg"}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h3 className="font-semibold">{item.product.name}</h3>
                            <p className="text-sm text-muted-foreground">{item.product.category}</p>
                          </div>
                          <p className="text-lg font-bold text-primary">${item.price}</p>
                        </div>

                        <div className="flex items-center gap-2">
                          <label className="text-sm">Cantidad:</label>
                          <Input
                            type="number"
                            min="1"
                            max={item.product.stock}
                            value={item.quantity}
                            onChange={(e) => handleUpdateQuantity(item.productId, Number.parseInt(e.target.value))}
                            className="w-20"
                          />
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleRemove(item.productId)}
                            className="ml-auto text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Resumen del Pedido</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2 border-b border-border pb-4">
                    <div className="flex justify-between">
                      <span>Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Impuestos (10%)</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span className="text-primary">${total.toFixed(2)}</span>
                  </div>

                  <Link href="/checkout" className="w-full">
                    <Button className="w-full">Proceder al Pago</Button>
                  </Link>

                  <Link href="/catalog" className="w-full">
                    <Button variant="outline" className="w-full bg-transparent">
                      Continuar Comprando
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
