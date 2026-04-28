"use client"

import { RecipeCard } from "./recipe-card"

const recipes = [
  {
    id: 1,
    title: "Tamales Oaxaqueños de Mole Negro",
    image: "https://images.unsplash.com/photo-1617692855027-33b14f061079?w=600&h=600&fit=crop",
    taughtBy: "Abuela Esperanza",
    taughtByAvatar: "https://images.unsplash.com/photo-1566616213894-2d4e1baee5d8?w=150&h=150&fit=crop&crop=face",
    country: "Mexico",
    countryFlag: "MX",
    likes: 234,
    savedCount: 89,
    author: "Maria Garcia",
    authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
    occasion: "Navidad",
  },
  {
    id: 2,
    title: "Paella Valenciana de la Familia",
    image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=600&h=600&fit=crop",
    taughtBy: "Bisabuelo Antonio",
    taughtByAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    country: "Espana",
    countryFlag: "ES",
    likes: 456,
    savedCount: 178,
    author: "Carlos Rodriguez",
    authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    occasion: "Domingos",
  },
  {
    id: 3,
    title: "Empanadas Argentinas de Carne",
    image: "https://images.unsplash.com/photo-1604719312566-8912e9227c6a?w=600&h=600&fit=crop",
    taughtBy: "Tia Marta",
    taughtByAvatar: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=150&h=150&fit=crop&crop=face",
    country: "Argentina",
    countryFlag: "AR",
    likes: 312,
    savedCount: 145,
    author: "Lucia Fernandez",
    authorAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    occasion: "Fiestas Patrias",
  },
  {
    id: 4,
    title: "Ceviche Peruano Tradicional",
    image: "https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?w=600&h=600&fit=crop",
    taughtBy: "Abuela Mercedes",
    taughtByAvatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face",
    country: "Peru",
    countryFlag: "PE",
    likes: 521,
    savedCount: 234,
    author: "Diego Vargas",
    authorAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
    occasion: "Verano",
  },
  {
    id: 5,
    title: "Feijoada Completa Brasilena",
    image: "https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?w=600&h=600&fit=crop",
    taughtBy: "Vovo Helena",
    taughtByAvatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&h=150&fit=crop&crop=face",
    country: "Brasil",
    countryFlag: "BR",
    likes: 387,
    savedCount: 156,
    author: "Ana Paula Silva",
    authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
    occasion: "Sabados",
  },
]

export function RecipeFeed() {
  return (
    <div className="flex flex-col gap-8 px-4 py-6 pb-28">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  )
}
