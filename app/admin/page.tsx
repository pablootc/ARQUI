"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { getProducts, updateProduct, type Product } from "@/lib/products"
import { getCurrentUser, logout } from "@/lib/auth"
import { Edit2, Save, X, LogOut } from "lucide-react"

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editData, setEditData] = useState<Partial<Product>>({})
  const [user, setUser] = useState<any>(null)
  const [mounted, setMounted] = useState(false)
  const router = useRouter()

  useEffect(() => {
    setMounted(true)
    const currentUser = getCurrentUser()
    if (!currentUser || !currentUser.isAdmin) {
      router.push("/")
      return
    }
    setUser(currentUser)
    loadProducts()
  }, [router])

  const loadProducts = () => {
    const allProducts = getProducts()
    setProducts(allProducts)
  }

  if (!mounted) return null

  const handleEdit = (product: Product) => {
    setEditingId(product.id)
    setEditData(product)
  }

  const handleSave = () => {
    if (editingId && editData) {
      updateProduct(editingId, editData)
      loadProducts()
      setEditingId(null)
      setEditData({})
    }
  }

  const handleCancel = () => {
    setEditingId(null)
    setEditData({})
  }

  const handleInputChange = (field: keyof Product, value: any) => {
    setEditData((prev) => ({ ...prev, [field]: value }))
  }

  const handleLogout = () => {
    logout()
    router.push("/")
  }

  return (
    <div className="min-h-screen bg-background">
      <nav className="bg-white border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold">
              🐾
            </div>
            <h1 className="text-2xl font-bold text-primary">PetShop - Admin</h1>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/catalog">
              <Button variant="outline" size="sm">
                Volver a Tienda
              </Button>
            </Link>
            <Button onClick={handleLogout} size="sm" variant="ghost" className="gap-2">
              <LogOut className="w-4 h-4" />
              Salir
            </Button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold">Gestión de Productos</h2>
          <p className="text-muted-foreground">Edita el stock y detalles de los productos</p>
        </div>

        <div className="space-y-4">
          {products.map((product) => (
            <Card key={product.id}>
              <CardContent className="py-6">
                {editingId === product.id ? (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      <div>
                        <label className="text-sm font-medium">Nombre</label>
                        <Input
                          value={editData.name || ""}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Precio</label>
                        <Input
                          type="number"
                          step="0.01"
                          value={editData.price || ""}
                          onChange={(e) => handleInputChange("price", Number.parseFloat(e.target.value))}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Stock</label>
                        <Input
                          type="number"
                          value={editData.stock || ""}
                          onChange={(e) => handleInputChange("stock", Number.parseInt(e.target.value))}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium">Descripción</label>
                      <Input
                        value={editData.description || ""}
                        onChange={(e) => handleInputChange("description", e.target.value)}
                      />
                    </div>

                    <div className="flex gap-2">
                      <Button onClick={handleSave} size="sm" className="gap-2">
                        <Save className="w-4 h-4" />
                        Guardar
                      </Button>
                      <Button onClick={handleCancel} size="sm" variant="outline" className="gap-2 bg-transparent">
                        <X className="w-4 h-4" />
                        Cancelar
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-20 h-20 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                        <img
                          src={product.image || "/placeholder.svg"}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{product.name}</h3>
                        <p className="text-sm text-muted-foreground">{product.category}</p>
                        <div className="flex gap-4 mt-2">
                          <div>
                            <span className="text-xs text-muted-foreground">Precio: </span>
                            <span className="font-bold">${product.price}</span>
                          </div>
                          <div>
                            <span className="text-xs text-muted-foreground">Stock: </span>
                            <span className={`font-bold ${product.stock > 0 ? "text-green-600" : "text-destructive"}`}>
                              {product.stock}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <Button onClick={() => handleEdit(product)} size="sm" className="gap-2 flex-shrink-0">
                      <Edit2 className="w-4 h-4" />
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
