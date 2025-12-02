"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { getCurrentUser, logout } from "@/lib/auth"
import { User } from "lucide-react"

export default function Home() {
  const [user, setUser] = useState<any>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setUser(getCurrentUser())
  }, [])

  if (!mounted) return null

  const handleLogout = () => {
    logout()
    setUser(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/10 to-background">
      <nav className="bg-white border-b border-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground font-bold">
              🐾
            </div>
            <h1 className="text-2xl font-bold text-primary">PetShop</h1>
          </div>
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <span className="text-foreground flex items-center gap-2">
                  <User className="w-4 h-4" />
                  {user.name}
                </span>
                {user.isAdmin && (
                  <Link href="/admin">
                    <Button variant="outline" size="sm">
                      Admin
                    </Button>
                  </Link>
                )}
                <Link href="/cart">
                  <Button variant="outline" size="sm">
                    Carrito
                  </Button>
                </Link>
                <Button onClick={handleLogout} size="sm">
                  Cerrar sesión
                </Button>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="outline" size="sm">
                    Iniciar sesión
                  </Button>
                </Link>
                <Link href="/register">
                  <Button size="sm">Registrarse</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Bienvenido a PetShop</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Los mejores productos para tus mascotas a los mejores precios
          </p>
          <Link href="/catalog">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Ver Catálogo
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg border border-border text-center">
            <div className="text-4xl mb-4">🐕</div>
            <h3 className="text-xl font-bold mb-2">Perros</h3>
            <p className="text-muted-foreground">Alimentos premium y accesorios para tu perro</p>
          </div>
          <div className="bg-white p-8 rounded-lg border border-border text-center">
            <div className="text-4xl mb-4">🐈</div>
            <h3 className="text-xl font-bold mb-2">Gatos</h3>
            <p className="text-muted-foreground">Todo lo que necesitas para tu gato feliz</p>
          </div>
          <div className="bg-white p-8 rounded-lg border border-border text-center">
            <div className="text-4xl mb-4">🏠</div>
            <h3 className="text-xl font-bold mb-2">Accesorios</h3>
            <p className="text-muted-foreground">Camas, juguetes y más para tu mascota</p>
          </div>
        </div>
      </main>
    </div>
  )
}
