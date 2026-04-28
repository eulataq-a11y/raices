"use client"

import { useState } from "react"
import Image from "next/image"
import { Settings, BookOpen, Heart, Bookmark, Grid3X3 } from "lucide-react"
import { BottomNavigation } from "@/components/bottom-navigation"

const userProfile = {
  name: "Maria Elena Rodriguez",
  username: "@mariaelena",
  avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
  bio: "Guardiana de las recetas de mi abuela. Compartiendo tradiciones desde Oaxaca.",
  recipesCount: 24,
  savedCount: 89,
  familiesCount: 3,
}

const userRecipes = [
  {
    id: 1,
    title: "Mole Negro Oaxaqueno",
    image: "https://images.unsplash.com/photo-1534352956036-cd81e27dd615?w=400&h=400&fit=crop",
    likes: 156,
  },
  {
    id: 2,
    title: "Tamales de Rajas",
    image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=400&h=400&fit=crop",
    likes: 89,
  },
  {
    id: 3,
    title: "Chocolate Oaxaqueno",
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&h=400&fit=crop",
    likes: 234,
  },
  {
    id: 4,
    title: "Tlayudas",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&h=400&fit=crop",
    likes: 178,
  },
  {
    id: 5,
    title: "Mezcal con Naranja",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=400&fit=crop",
    likes: 67,
  },
  {
    id: 6,
    title: "Chapulines",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=400&fit=crop",
    likes: 45,
  },
]

const savedRecipes = [
  {
    id: 7,
    title: "Ceviche Peruano",
    image: "https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?w=400&h=400&fit=crop",
    likes: 312,
  },
  {
    id: 8,
    title: "Empanadas Argentinas",
    image: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=400&h=400&fit=crop",
    likes: 245,
  },
  {
    id: 9,
    title: "Arepas Venezolanas",
    image: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=400&h=400&fit=crop",
    likes: 189,
  },
]

export default function PerfilPage() {
  const [activeTab, setActiveTab] = useState<"recetas" | "guardadas">("recetas")

  const displayedRecipes = activeTab === "recetas" ? userRecipes : savedRecipes

  return (
    <div className="min-h-screen bg-background max-w-lg mx-auto relative pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border/30">
        <div className="px-4 h-14 flex items-center justify-between">
          <h1 className="font-serif text-lg font-semibold text-foreground">
            {userProfile.username}
          </h1>
          <button className="w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>

      <main>
        {/* Profile Info */}
        <div className="px-4 py-6">
          <div className="flex items-start gap-5">
            <div className="relative w-20 h-20 rounded-full overflow-hidden ring-4 ring-primary/20 flex-shrink-0">
              <Image
                src={userProfile.avatar}
                alt={userProfile.name}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="font-serif text-xl font-semibold text-foreground">
                {userProfile.name}
              </h2>
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                {userProfile.bio}
              </p>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-around mt-6 py-4 bg-secondary/50 rounded-2xl">
            <div className="text-center">
              <p className="text-xl font-bold text-foreground">{userProfile.recipesCount}</p>
              <p className="text-xs text-muted-foreground mt-0.5">Recetas</p>
            </div>
            <div className="w-px h-8 bg-border" />
            <div className="text-center">
              <p className="text-xl font-bold text-foreground">{userProfile.savedCount}</p>
              <p className="text-xs text-muted-foreground mt-0.5">Guardadas</p>
            </div>
            <div className="w-px h-8 bg-border" />
            <div className="text-center">
              <p className="text-xl font-bold text-foreground">{userProfile.familiesCount}</p>
              <p className="text-xs text-muted-foreground mt-0.5">Familias</p>
            </div>
          </div>

          {/* Edit Profile Button */}
          <button className="w-full h-11 mt-4 rounded-xl bg-secondary text-foreground font-medium hover:bg-secondary/80 transition-colors">
            Editar perfil
          </button>
        </div>

        {/* Tabs */}
        <div className="border-b border-border">
          <div className="flex">
            <button
              onClick={() => setActiveTab("recetas")}
              className={`flex-1 py-3 flex items-center justify-center gap-2 border-b-2 transition-colors ${
                activeTab === "recetas"
                  ? "border-primary text-foreground"
                  : "border-transparent text-muted-foreground"
              }`}
            >
              <Grid3X3 className="w-5 h-5" />
              <span className="text-sm font-medium">Mis Recetas</span>
            </button>
            <button
              onClick={() => setActiveTab("guardadas")}
              className={`flex-1 py-3 flex items-center justify-center gap-2 border-b-2 transition-colors ${
                activeTab === "guardadas"
                  ? "border-primary text-foreground"
                  : "border-transparent text-muted-foreground"
              }`}
            >
              <Bookmark className="w-5 h-5" />
              <span className="text-sm font-medium">Guardadas</span>
            </button>
          </div>
        </div>

        {/* Recipe Grid */}
        <div className="p-1">
          <div className="grid grid-cols-3 gap-0.5">
            {displayedRecipes.map((recipe) => (
              <article key={recipe.id} className="relative aspect-square group cursor-pointer">
                <Image
                  src={recipe.image}
                  alt={recipe.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="flex items-center gap-1 text-white">
                    <Heart className="w-5 h-5 fill-white" />
                    <span className="font-medium">{recipe.likes}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {displayedRecipes.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full bg-secondary mx-auto mb-4 flex items-center justify-center">
              <BookOpen className="w-8 h-8 text-muted-foreground" />
            </div>
            <p className="text-muted-foreground">
              {activeTab === "recetas"
                ? "Aun no has compartido recetas"
                : "No tienes recetas guardadas"}
            </p>
          </div>
        )}
      </main>

      <BottomNavigation />
    </div>
  )
}
