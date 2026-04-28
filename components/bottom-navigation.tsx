"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Search, PlusSquare, Users, User } from "lucide-react"

const navItems = [
  { id: "inicio", href: "/", icon: Home, label: "Inicio" },
  { id: "explorar", href: "/explorar", icon: Search, label: "Explorar" },
  { id: "subir", href: "/subir", icon: PlusSquare, label: "Subir" },
  { id: "familia", href: "/familia", icon: Users, label: "Familia" },
  { id: "perfil", href: "/perfil", icon: User, label: "Perfil" },
]

export function BottomNavigation() {
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname.startsWith(href)
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border/50 px-2 pb-safe z-50">
      <div className="max-w-lg mx-auto">
        <ul className="flex items-center justify-around h-16">
          {navItems.map((item) => {
            const active = isActive(item.href)
            const Icon = item.icon
            
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className={`flex flex-col items-center justify-center gap-1 w-16 h-14 rounded-xl transition-all active:scale-95 ${
                    active 
                      ? "text-primary" 
                      : "text-muted-foreground hover:text-card-foreground"
                  }`}
                  aria-label={item.label}
                  aria-current={active ? "page" : undefined}
                >
                  <Icon 
                    className={`w-6 h-6 transition-all ${
                      active ? "stroke-[2.5px]" : "stroke-[1.5px]"
                    }`} 
                  />
                  <span className={`text-[10px] font-medium transition-all ${
                    active ? "opacity-100" : "opacity-70"
                  }`}>
                    {item.label}
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}
