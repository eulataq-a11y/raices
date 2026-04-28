"use client"

import { BookOpen, Plus } from "lucide-react"

const cookbooks = [
  { 
    id: 1, 
    name: "Recetas de Abuela Rosa", 
    recipeCount: 24,
    coverColor: "from-amber-700 to-amber-900",
    spineColor: "bg-amber-950"
  },
  { 
    id: 2, 
    name: "Cocina de Mamá", 
    recipeCount: 18,
    coverColor: "from-emerald-700 to-emerald-900",
    spineColor: "bg-emerald-950"
  },
  { 
    id: 3, 
    name: "Tradiciones Navideñas", 
    recipeCount: 12,
    coverColor: "from-red-700 to-red-900",
    spineColor: "bg-red-950"
  },
  { 
    id: 4, 
    name: "Postres de Tía Carmen", 
    recipeCount: 15,
    coverColor: "from-rose-600 to-rose-800",
    spineColor: "bg-rose-950"
  },
]

export function FamilyCookbooks() {
  return (
    <section className="py-6 border-b border-border/30">
      <div className="flex items-center justify-between px-4 mb-4">
        <h2 className="font-serif text-lg font-semibold text-foreground">
          Recetarios Familiares
        </h2>
        <button className="text-sm text-primary font-medium hover:underline">
          Ver todos
        </button>
      </div>
      
      <div className="flex gap-4 overflow-x-auto px-4 pb-2 scrollbar-hide">
        {/* Add new cookbook button */}
        <button
          className="flex-shrink-0 w-28 h-36 rounded-lg border-2 border-dashed border-primary/40 bg-secondary/30 flex flex-col items-center justify-center gap-2 hover:bg-secondary/50 transition-colors"
          aria-label="Crear nuevo recetario"
        >
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
            <Plus className="w-5 h-5 text-primary" />
          </div>
          <span className="text-xs text-muted-foreground font-medium text-center px-2">
            Nuevo recetario
          </span>
        </button>

        {cookbooks.map((cookbook) => (
          <button
            key={cookbook.id}
            className="flex-shrink-0 group"
            aria-label={`Abrir ${cookbook.name}`}
          >
            {/* Book shape */}
            <div className="relative w-28 h-36 flex">
              {/* Spine */}
              <div className={`w-3 h-full ${cookbook.spineColor} rounded-l-sm shadow-inner`} />
              
              {/* Cover */}
              <div className={`flex-1 bg-gradient-to-br ${cookbook.coverColor} rounded-r-lg shadow-md group-hover:shadow-lg transition-shadow overflow-hidden`}>
                {/* Cover texture/pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-2 left-4 right-2 h-px bg-amber-200" />
                  <div className="absolute top-4 left-4 right-2 h-px bg-amber-200" />
                  <div className="absolute bottom-4 left-4 right-2 h-px bg-amber-200" />
                </div>
                
                {/* Content */}
                <div className="relative h-full flex flex-col justify-between p-3 text-left">
                  <div>
                    <BookOpen className="w-4 h-4 text-white/70 mb-2" />
                    <h3 className="text-xs font-serif font-medium text-white leading-tight line-clamp-3">
                      {cookbook.name}
                    </h3>
                  </div>
                  <p className="text-[10px] text-white/60">
                    {cookbook.recipeCount} recetas
                  </p>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}
