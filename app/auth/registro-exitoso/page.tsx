import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { BottomNavigation } from '@/components/bottom-navigation'

export default function RegistroExitosoPage() {
  return (
    <div className="min-h-screen bg-background max-w-lg mx-auto relative">
      <div className="flex min-h-[calc(100vh-80px)] items-center justify-center p-6">
        <div className="w-full max-w-sm text-center">
          <div className="mb-8">
            <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">✉️</span>
            </div>
            <h1 className="font-serif text-2xl font-bold text-foreground mb-2">
              ¡Revisa tu correo!
            </h1>
            <p className="text-muted-foreground">
              Te enviamos un enlace de confirmacion a tu correo electronico. 
              Haz clic en el enlace para activar tu cuenta.
            </p>
          </div>

          <div className="bg-card rounded-2xl p-6 shadow-sm border border-border">
            <p className="text-sm text-muted-foreground mb-4">
              ¿No recibiste el correo? Revisa tu carpeta de spam o intenta nuevamente.
            </p>
            <Link href="/auth/login">
              <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                Ir a iniciar sesion
              </Button>
            </Link>
          </div>
        </div>
      </div>
      <BottomNavigation />
    </div>
  )
}
