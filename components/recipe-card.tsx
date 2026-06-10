"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Heart, Bookmark } from "lucide-react"
import { createClient } from "@/lib/supabase/client"

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
}

const countryFlags: Record<string, string> = {
  Mexico: "MX",
  Espana: "ES",
  Argentina: "AR",
  Peru: "PE",
  Brasil: "BR",
  Colombia: "CO",
  Chile: "CL",
  Venezuela: "VE",
  Ecuador: "EC",
  Guatemala: "GT",
}

interface RecipeCardProps {
  recipe: {
    id: string
    title: string
    image_url: string | null
    taught_by: string
    taught_by_relation: string | null
    country: string
    occasion: string | null
    user_id: string
    profiles?: {
      full_name: string | null
      avatar_url: string | null
    }
    likes_count?: number
    is_liked?: boolean
    is_saved?: boolean
  }
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  const [isLiked, setIsLiked] = useState(recipe.is_liked || false)
  const [isSaved, setIsSaved] = useState(recipe.is_saved || false)
  const [likesCount, setLikesCount] = useState(recipe.likes_count || 0)
  const supabase = createClient()

  const handleLike = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      window.location.href = '/auth/login'
      return
    }

    if (recipe.id.startsWith('demo-')) {
      setIsLiked(!isLiked)
      setLikesCount(isLiked ? likesCount - 1 : likesCount + 1)
      return
    }

    if (isLiked) {
      await supabase
        .from('recipe_likes')
        .delete()
        .eq('recipe_id', recipe.id)
        .eq('user_id', user.id)
      setLikesCount(likesCount - 1)
    } else {
      await supabase
        .from('recipe_likes')
        .insert({ recipe_id: recipe.id, user_id: user.id })
      setLikesCount(likesCount + 1)
    }
    setIsLiked(!isLiked)
  }

  const handleSave = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const { data: { user } } = await supabase.auth.getUser()
    
    if (!user) {
      window.location.href = '/auth/login'
      return
    }

    if (recipe.id.startsWith('demo-')) {
      setIsSaved(!isSaved)
      return
    }

    if (isSaved) {
      await supabase
        .from('recipe_saves')
        .delete()
        .eq('recipe_id', recipe.id)
        .eq('user_id', user.id)
    } else {
      await supabase
        .from('recipe_saves')
        .insert({ recipe_id: recipe.id, user_id: user.id })
    }
    setIsSaved(!isSaved)
  }

  const countryFlag = countryFlags[recipe.country] || recipe.country.slice(0, 2).toUpperCase()
  const defaultImage = "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=600&h=600&fit=crop"
  const defaultAvatar = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  const recipeSlug = slugify(recipe.title)

  return (
    <Link href={`/recetas/${recipe.id}`} className="block">
      <article className="bg-card rounded-3xl overflow-hidden shadow-sm border border-border/50 transition-transform hover:scale-[1.02] active:scale-[0.98]">
      {/* Recipe Image with occasion badge */}
      <div className="relative aspect-[4/3]">
        <Image
          src={recipe.image_url || defaultImage}
          alt={recipe.title}
          fill
          className="object-cover"
        />
        {/* Occasion Badge */}
        {recipe.occasion && (
          <div className="absolute top-4 left-4">
            <span className="inline-flex items-center px-3 py-1.5 rounded-full bg-card/90 backdrop-blur-sm text-xs font-medium text-card-foreground shadow-sm border border-border/30">
              {recipe.occasion}
            </span>
          </div>
        )}
        {/* Country Badge */}
        <div className="absolute top-4 right-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card/90 backdrop-blur-sm text-xs font-medium text-card-foreground shadow-sm border border-border/30">
            <span>{countryFlag}</span>
            <span>{recipe.country}</span>
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Title */}
        <h2 className="font-serif text-xl font-semibold text-card-foreground mb-4 leading-tight text-balance">
          {recipe.title}
        </h2>

        {/* Taught By - Prominent section */}
        <div className="bg-secondary/60 rounded-2xl p-4 mb-4 border border-border/30">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-primary/20 flex-shrink-0 bg-muted">
              <Image
                src={defaultAvatar}
                alt={recipe.taught_by}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground mb-0.5">Receta ensenada por</p>
              <p className="font-serif text-lg italic text-card-foreground truncate">
                {recipe.taught_by}
              </p>
              {recipe.taught_by_relation && (
                <p className="text-xs text-muted-foreground">{recipe.taught_by_relation}</p>
              )}
            </div>
          </div>
        </div>

        {/* Author and Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="relative w-8 h-8 rounded-full overflow-hidden ring-1 ring-border bg-muted">
              <Image
                src={recipe.profiles?.avatar_url || defaultAvatar}
                alt={recipe.profiles?.full_name || "Usuario"}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-medium text-card-foreground">
                {recipe.profiles?.full_name || "Usuario"}
              </p>
              <p className="text-xs text-muted-foreground">Compartida por</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleLike}
              className="flex items-center gap-1.5 transition-all active:scale-95"
              aria-label={isLiked ? "Quitar me gusta" : "Me gusta"}
            >
              <Heart
                className={`w-5 h-5 transition-colors ${
                  isLiked ? "fill-red-500 text-red-500" : "text-muted-foreground"
                }`}
              />
              <span className="text-sm text-muted-foreground">{likesCount}</span>
            </button>
            <button
              onClick={handleSave}
              className="transition-all active:scale-95"
              aria-label={isSaved ? "Quitar de guardados" : "Guardar receta"}
            >
              <Bookmark
                className={`w-5 h-5 transition-colors ${
                  isSaved ? "fill-primary text-primary" : "text-muted-foreground"
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </article>
    </Link>
  )
}
