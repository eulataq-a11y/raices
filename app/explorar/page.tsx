"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Search, Heart } from "lucide-react"
import { BottomNavigation } from "@/components/bottom-navigation"

const categories = [
  { id: "all", label: "Todas" },
  { id: "arroces", label: "Arroces" },
  { id: "sopas", label: "Sopas" },
  { id: "carnes", label: "Carnes" },
  { id: "postres", label: "Postres" },
  { id: "aperitivos", label: "Aperitivos" },
]

const recipes = [
  {
    id: "paella-valenciana",
    title: "Paella Valenciana",
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=400&h=400&fit=crop",
    country: "Espana",
    likes: 456,
    category: "arroces",
  },
  {
    id: "tortilla-de-patatas",
    title: "Tortilla de Patatas",
    image: "https://images.unsplash.com/photo-1599866997399-63d0b5aad066?w=400&h=400&fit=crop",
    country: "Espana",
    likes: 523,
    category: "huevos",
  },
  {
    id: "gazpacho-andaluz",
    title: "Gazpacho Andaluz",
    image: "https://images.unsplash.com/photo-1529566652340-2c41a1eb6d93?w=400&h=400&fit=crop",
    country: "Espana",
    likes: 312,
    category: "sopas",
  },
  {
    id: "fabada-asturiana",
    title: "Fabada Asturiana",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=400&fit=crop",
    country: "Espana",
    likes: 389,
    category: "sopas",
  },
  {
    id: "croquetas-caseras",
    title: "Croquetas de Jamon",
    image: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=400&h=400&fit=crop",
    country: "Espana",
    likes: 445,
    category: "aperitivos",
  },
  {
    id: "cocido-madrileno",
    title: "Cocido Madrileno",
    image: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=400&h=400&fit=crop",
    country: "Espana",
    likes: 367,
    category: "sopas",
  },
  {
    id: "pulpo-gallego",
    title: "Pulpo a la Gallega",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400&h=400&fit=crop",
    country: "Espana",
    likes: 298,
    category: "carnes",
  },
  {
    id: "churros-chocolate",
    title: "Churros con Chocolate",
    image: "https://images.unsplash.com/photo-1624371414361-e670edf4898f?w=400&h=400&fit=crop",
    country: "Espana",
    likes: 534,
    category: "postres",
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
            <Link
              key={recipe.id}
              href={`/recetas/${recipe.id}`}
              className="block"
            >
              <article className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border/50 transition-transform hover:scale-[1.02] active:scale-[0.98]">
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
            </Link>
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
