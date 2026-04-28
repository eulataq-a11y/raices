"use client"

import { Bell, MessageCircle } from "lucide-react"

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border/30">
      <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <span className="text-primary-foreground text-lg">🌿</span>
          </div>
          <h1 className="font-serif text-2xl font-bold text-foreground tracking-tight">
            Raíces
          </h1>
        </div>
        
        <div className="flex items-center gap-2">
          <button 
            className="w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            aria-label="Notificaciones"
          >
            <Bell className="w-5 h-5" />
          </button>
          <button 
            className="w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            aria-label="Mensajes"
          >
            <MessageCircle className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  )
}
