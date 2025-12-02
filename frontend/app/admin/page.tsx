"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { getCurrentUser, logout } from "@/lib/auth"
import { adminAPI } from "@/lib/api"
import { LogOut, ArrowLeft } from "lucide-react"

interface Product {
  id: string
  name: string
  price: number
  stock: number
  description: string
}

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")
  const [user, setUser] = useState<any>(null)
  const router = useRouter()

  const [editForm, setEditForm] = useState<Partial<Product>>({})

  useEffect(() => {
    const currentUser = getCurrentUser()
    if (!currentUser || !currentUser.isAdmin) {
      window.location.href = "/login"
      return
    }
    setUser(currentUser)

    const loadProducts = async () => {
      try {
        setLoading(true)
        const data = await adminAPI.getProducts()
        setProducts(data)
      } catch (err: any) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  const handleEdit = (product: Product) => {
    setEditingId(product.id)
    setEditForm(product)
  }

  const handleSave = async () => {
    if (!editingId) return

    try {
      setSaving(true)
      setError("")

      const updated = await adminAPI.updateProduct(editingId, {
        name: editForm.name,
        price: editForm.price,
        stock: editForm.stock,
        description: editForm.description,
      })

      // Update local state
      setProducts(products.map((p) => (p.id === editingId ? updated : p)))
      setEditingId(null)
      setEditForm({})
    } catch (err: any) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  const handleCancel = () => {
    setEditingId(null)
    setEditForm({})
    setError("")
  }

  const handleLogout = () => {
    logout()
    setUser(null)
    window.location.href = "/"
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Cargando productos...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-white border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/catalog" className="flex items-center gap-2 hover:opacity-80">
            <ArrowLeft className="w-4 h-4" />
            <h1 className="text-2xl font-bold text-primary">Panel Admin</h1>
          </Link>
          <Button onClick={handleLogout} size="sm" variant="ghost" className="gap-2">
            <LogOut className="w-4 h-4" />
            Salir
          </Button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-3xl font-bold mb-8">Gestión de Productos</h2>

        {error && <div className="bg-destructive/10 text-destructive p-4 rounded-md mb-6">{error}</div>}

        <div className="space-y-4">
          {products.map((product) => (
            <Card key={product.id} className="overflow-hidden">
              <CardContent className="p-6">
                {editingId === product.id ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium">Nombre</label>
                        <Input
                          value={editForm.name || ""}
                          onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Precio</label>
                        <Input
                          type="number"
                          step="0.01"
                          value={editForm.price || ""}
                          onChange={(e) => setEditForm({ ...editForm, price: Number.parseFloat(e.target.value) })}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Stock</label>
                        <Input
                          type="number"
                          value={editForm.stock || ""}
                          onChange={(e) => setEditForm({ ...editForm, stock: Number.parseInt(e.target.value) })}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Descripción</label>
                        <Input
                          value={editForm.description || ""}
                          onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                        />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={handleSave} disabled={saving} className="flex-1">
                        {saving ? "Guardando..." : "Guardar"}
                      </Button>
                      <Button
                        onClick={handleCancel}
                        variant="outline"
                        className="flex-1 bg-transparent"
                        disabled={saving}
                      >
                        Cancelar
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold">{product.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{product.description}</p>
                      <div className="flex gap-4 mt-3 text-sm">
                        <span>Precio: ${product.price.toFixed(2)}</span>
                        <span className={product.stock > 0 ? "text-green-600" : "text-destructive"}>
                          Stock: {product.stock}
                        </span>
                      </div>
                    </div>
                    <Button onClick={() => handleEdit(product)} size="sm">
                      Editar
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
