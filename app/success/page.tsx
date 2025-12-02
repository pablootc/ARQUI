"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"

export default function SuccessPage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/10 to-background flex items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardContent className="pt-8 text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />

          <CardTitle className="text-2xl mb-2">¡Compra Completada!</CardTitle>
          <CardDescription className="mb-6">
            Tu pedido ha sido procesado exitosamente. Recibirás un email de confirmación pronto.
          </CardDescription>

          <div className="bg-muted p-4 rounded-lg mb-6">
            <p className="text-sm text-muted-foreground">
              Número de Pedido:{" "}
              <span className="font-semibold text-foreground">#PET{Date.now().toString().slice(-6)}</span>
            </p>
          </div>

          <div className="flex gap-3">
            <Link href="/catalog" className="flex-1">
              <Button variant="outline" className="w-full bg-transparent">
                Continuar Comprando
              </Button>
            </Link>
            <Link href="/" className="flex-1">
              <Button className="w-full">Ir al Inicio</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
