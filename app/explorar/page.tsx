"use client"

import { useState } from "react"
import Image from "next/image"
import { Search, Heart } from "lucide-react"
import { BottomNavigation } from "@/components/bottom-navigation"

const categories = [
  { id: "all", label: "Todas" },
  { id: "postres", label: "Postres" },
  { id: "sopas", label: "Sopas" },
  { id: "carnes", label: "Carnes" },
  { id: "panes", label: "Panes" },
  { id: "bebidas", label: "Bebidas" },
]

const recipes = [
  {
    id: 1,
    title: "Empanadas de Pino",
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=400&h=400&fit=crop",
    country: "Chile",
    likes: 234,
    category: "carnes",
  },
  {
    id: 2,
    title: "Tres Leches",
    image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=400&h=400&fit=crop",
    country: "Nicaragua",
    likes: 189,
    category: "postres",
  },
  {
    id: 3,
    title: "Pozole Rojo",
    image: "https://images.unsplash.com/photo-1613514785940-daed07799d9b?w=400&h=400&fit=crop",
    country: "Mexico",
    likes: 312,
    category: "sopas",
  },
  {
    id: 4,
    title: "Pan de Muerto",
    image: "https://images.unsplash.com/photo-1605792657660-596af9009e82?w=400&h=400&fit=crop",
    country: "Mexico",
    likes: 156,
    category: "panes",
  },
  {
    id: 5,
    title: "Ceviche Peruano",
    image: "https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?w=400&h=400&fit=crop",
    country: "Peru",
    likes: 278,
    category: "carnes",
  },
  {
    id: 6,
    title: "Churros con Chocolate",
    image: "https://images.unsplash.com/photo-1624371414361-e670edf4898f?w=400&h=400&fit=crop",
    country: "Espana",
    likes: 445,
    category: "postres",
  },
  {
    id: 7,
    title: "Sancocho",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=400&fit=crop",
    country: "Colombia",
    likes: 198,
    category: "sopas",
  },
  {
    id: 8,
    title: "Agua de Jamaica",
    image: "https://images.unsplash.com/photo-1499638673689-79a0b5115d87?w=400&h=400&fit=crop",
    country: "Mexico",
    likes: 167,
    category: "bebidas",
  },
]

export default function ExplorarPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("all")

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch = recipe.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = activeCategory === "all" || recipe.category === activeCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-background max-w-lg mx-auto relative pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border/30">
        <div className="px-4 pt-4 pb-3">
          <h1 className="font-serif text-2xl font-bold text-foreground mb-4">Explorar</h1>
          
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buscar recetas, ingredientes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-12 pr-4 rounded-2xl bg-secondary border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="px-4 pb-3 overflow-x-auto scrollbar-hide">
          <div className="flex gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  activeCategory === category.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Recipe Grid */}
      <main className="p-4">
        <div className="grid grid-cols-2 gap-3">
          {filteredRecipes.map((recipe) => (
            <article
              key={recipe.id}
              className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border/50"
            >
              <div className="relative aspect-square">
                <Image
                  src={recipe.image}
                  alt={recipe.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute bottom-2 right-2 flex items-center gap-1 px-2 py-1 rounded-full bg-card/90 backdrop-blur-sm text-xs">
                  <Heart className="w-3 h-3 text-red-500 fill-red-500" />
                  <span>{recipe.likes}</span>
                </div>
              </div>
              <div className="p-3">
                <h3 className="font-medium text-sm text-card-foreground line-clamp-1">
                  {recipe.title}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">{recipe.country}</p>
              </div>
            </article>
          ))}
        </div>

        {filteredRecipes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No se encontraron recetas</p>
          </div>
        )}
      </main>

      <BottomNavigation />
    </div>
  )
}
