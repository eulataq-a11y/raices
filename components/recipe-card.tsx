"use client"

import { useState } from "react"
import Image from "next/image"
import { Heart, Bookmark, MapPin } from "lucide-react"

interface RecipeCardProps {
  recipe: {
    id: number
    title: string
    image: string
    taughtBy: string
    taughtByAvatar: string
    country: string
    countryFlag: string
    likes: number
    savedCount: number
    author: string
    authorAvatar: string
    occasion?: string
  }
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  const [isLiked, setIsLiked] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [likesCount, setLikesCount] = useState(recipe.likes)

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikesCount(isLiked ? likesCount - 1 : likesCount + 1)
  }

  const handleSave = () => {
    setIsSaved(!isSaved)
  }

  return (
    <article className="bg-card rounded-3xl overflow-hidden shadow-sm border border-border/50">
      {/* Recipe Image with occasion badge */}
      <div className="relative aspect-[4/3]">
        <Image
          src={recipe.image}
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
            <span>{recipe.countryFlag}</span>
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
            <div className="relative w-12 h-12 rounded-full overflow-hidden ring-2 ring-primary/20 flex-shrink-0">
              <Image
                src={recipe.taughtByAvatar}
                alt={recipe.taughtBy}
                fill
                className="object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs text-muted-foreground mb-0.5">Receta enseñada por</p>
              <p className="font-serif text-lg italic text-card-foreground truncate">
                {recipe.taughtBy}
              </p>
            </div>
          </div>
        </div>

        {/* Author and Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="relative w-8 h-8 rounded-full overflow-hidden ring-1 ring-border">
              <Image
                src={recipe.authorAvatar}
                alt={recipe.author}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="text-sm font-medium text-card-foreground">{recipe.author}</p>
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
  )
}
