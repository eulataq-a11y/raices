import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { BottomNavigation } from '@/components/bottom-navigation'

export default function AuthErrorPage() {
  return (
    <div className="min-h-screen bg-background max-w-lg mx-auto relative">
      <div className="flex min-h-[calc(100vh-80px)] items-center justify-center p-6">
        <div className="w-full max-w-sm text-center">
          <div className="mb-8">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">😔</span>
            </div>
            <h1 className="font-serif text-2xl font-bold text-foreground mb-2">
              Algo salio mal
            </h1>
            <p className="text-muted-foreground">
              Hubo un problema con la autenticacion. Por favor intenta nuevamente.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <Link href="/auth/login">
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                Iniciar sesion
              </Button>
            </Link>
            <Link href="/auth/registro">
              <Button variant="outline" className="w-full">
                Crear cuenta
              </Button>
            </Link>
          </div>
        </div>
      </div>
      <BottomNavigation />
    </div>
  )
}
