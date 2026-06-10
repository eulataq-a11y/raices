"use client"

import { useEffect, useState } from "react"
import { RecipeCard } from "./recipe-card"
import { createClient } from "@/lib/supabase/client"
import { Loader2 } from "lucide-react"

interface Recipe {
  id: string
  title: string
  image_url: string | null
  taught_by: string
  taught_by_relation: string | null
  country: string
  occasion: string | null
  user_id: string
  created_at: string
  profiles?: {
    full_name: string | null
    avatar_url: string | null
  }
  likes_count?: number
  is_liked?: boolean
  is_saved?: boolean
}

// Placeholder recipes for demo when database is empty - Spanish cuisine with accurate images
const placeholderRecipes = [
  {
    id: "paella-valenciana",
    title: "Paella Valenciana",
    image_url: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=600&h=600&fit=crop",
    taught_by: "Abuela Carmen",
    taught_by_relation: "Abuela",
    country: "Espana",
    occasion: "Domingos",
    user_id: "demo",
    created_at: new Date().toISOString(),
    profiles: { full_name: "Carlos Martinez", avatar_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face" },
    likes_count: 456,
    is_liked: false,
    is_saved: false,
  },
  {
    id: "tortilla-de-patatas",
    title: "Tortilla de Patatas",
    image_url: "https://images.unsplash.com/photo-1599866997399-63d0b5aad066?w=600&h=600&fit=crop",
    taught_by: "Bisabuela Pilar",
    taught_by_relation: "Bisabuela",
    country: "Espana",
    occasion: "Cualquier dia",
    user_id: "demo",
    created_at: new Date().toISOString(),
    profiles: { full_name: "Maria Lopez", avatar_url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face" },
    likes_count: 523,
    is_liked: false,
    is_saved: false,
  },
  {
    id: "gazpacho-andaluz",
    title: "Gazpacho Andaluz",
    image_url: "https://images.unsplash.com/photo-1529566652340-2c41a1eb6d93?w=600&h=600&fit=crop",
    taught_by: "Tia Rocio",
    taught_by_relation: "Tia",
    country: "Espana",
    occasion: "Verano",
    user_id: "demo",
    created_at: new Date().toISOString(),
    profiles: { full_name: "Ana Garcia", avatar_url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face" },
    likes_count: 312,
    is_liked: false,
    is_saved: false,
  },
  {
    id: "fabada-asturiana",
    title: "Fabada Asturiana",
    image_url: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&h=600&fit=crop",
    taught_by: "Abuelo Manuel",
    taught_by_relation: "Abuelo",
    country: "Espana",
    occasion: "Invierno",
    user_id: "demo",
    created_at: new Date().toISOString(),
    profiles: { full_name: "Pedro Fernandez", avatar_url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face" },
    likes_count: 389,
    is_liked: false,
    is_saved: false,
  },
  {
    id: "croquetas-caseras",
    title: "Croquetas Caseras de Jamon",
    image_url: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=600&h=600&fit=crop",
    taught_by: "Abuela Teresa",
    taught_by_relation: "Abuela",
    country: "Espana",
    occasion: "Fiestas",
    user_id: "demo",
    created_at: new Date().toISOString(),
    profiles: { full_name: "Laura Ruiz", avatar_url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face" },
    likes_count: 445,
    is_liked: false,
    is_saved: false,
  },
  {
    id: "churros-chocolate",
    title: "Churros con Chocolate",
    image_url: "https://images.unsplash.com/photo-1624371414361-e670edf4898f?w=600&h=600&fit=crop",
    taught_by: "Abuela Concha",
    taught_by_relation: "Abuela",
    country: "Espana",
    occasion: "Desayuno",
    user_id: "demo",
    created_at: new Date().toISOString(),
    profiles: { full_name: "Javier Sanchez", avatar_url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face" },
    likes_count: 534,
    is_liked: false,
    is_saved: false,
  },
]

export function RecipeFeed() {
  const [recipes, setRecipes] = useState<Recipe[]>([])
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    async function fetchRecipes() {
      try {
        const { data: { user } } = await supabase.auth.getUser()
        
        const { data: recipesData, error } = await supabase
          .from('recipes')
          .select(`
            *,
            profiles:user_id (full_name, avatar_url)
          `)
          .eq('is_public', true)
          .order('created_at', { ascending: false })

        if (error) {
          console.log("[v0] Error fetching recipes:", error)
          setRecipes(placeholderRecipes)
          setLoading(false)
          return
        }

        if (!recipesData || recipesData.length === 0) {
          setRecipes(placeholderRecipes)
          setLoading(false)
          return
        }

        // Get likes count for each recipe
        const recipesWithLikes = await Promise.all(
          recipesData.map(async (recipe) => {
            const { count: likesCount } = await supabase
              .from('recipe_likes')
              .select('*', { count: 'exact', head: true })
              .eq('recipe_id', recipe.id)

            let isLiked = false
            let isSaved = false

            if (user) {
              const { data: likeData } = await supabase
                .from('recipe_likes')
                .select('id')
                .eq('recipe_id', recipe.id)
                .eq('user_id', user.id)
                .single()

              const { data: saveData } = await supabase
                .from('recipe_saves')
                .select('id')
                .eq('recipe_id', recipe.id)
                .eq('user_id', user.id)
                .single()

              isLiked = !!likeData
              isSaved = !!saveData
            }

            return {
              ...recipe,
              likes_count: likesCount || 0,
              is_liked: isLiked,
              is_saved: isSaved,
            }
          })
        )

        setRecipes(recipesWithLikes)
      } catch (err) {
        console.log("[v0] Fetch error:", err)
        setRecipes(placeholderRecipes)
      } finally {
        setLoading(false)
      }
    }

    fetchRecipes()
  }, [supabase])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-8 px-4 py-6 pb-28">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  )
}
