"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Save, Trash2 } from "lucide-react"
import { BottomNavigation } from "@/components/bottom-navigation"

const daysOfWeek = [
  { id: "lunes", label: "Lunes" },
  { id: "martes", label: "Martes" },
  { id: "miercoles", label: "Miercoles" },
  { id: "jueves", label: "Jueves" },
  { id: "viernes", label: "Viernes" },
  { id: "sabado", label: "Sabado" },
  { id: "domingo", label: "Domingo" },
]

const mealTypes = [
  { id: "desayuno", label: "Desayuno" },
  { id: "almuerzo", label: "Almuerzo" },
  { id: "cena", label: "Cena" },
]

// Available recipes to choose from
const availableRecipes = [
  { id: "paella-valenciana", title: "Paella Valenciana" },
  { id: "tortilla-de-patatas", title: "Tortilla de Patatas" },
  { id: "gazpacho-andaluz", title: "Gazpacho Andaluz" },
  { id: "fabada-asturiana", title: "Fabada Asturiana" },
  { id: "croquetas-caseras", title: "Croquetas de Jamon" },
  { id: "cocido-madrileno", title: "Cocido Madrileno" },
  { id: "pulpo-gallego", title: "Pulpo a la Gallega" },
  { id: "churros-chocolate", title: "Churros con Chocolate" },
  { id: "ensalada-mixta", title: "Ensalada Mixta" },
  { id: "tostadas-tomate", title: "Tostadas con Tomate" },
  { id: "cafe-leche", title: "Cafe con Leche" },
  { id: "fruta-temporada", title: "Fruta de Temporada" },
]

type WeeklyMenu = {
  [day: string]: {
    [meal: string]: string
  }
}

export default function MenuSemanalPage() {
  const router = useRouter()
  const [menu, setMenu] = useState<WeeklyMenu>({})
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    // Load saved menu from localStorage
    const savedMenu = localStorage.getItem("weeklyMenu")
    if (savedMenu) {
      setMenu(JSON.parse(savedMenu))
    } else {
      // Initialize empty menu
      const emptyMenu: WeeklyMenu = {}
      daysOfWeek.forEach((day) => {
        emptyMenu[day.id] = {
          desayuno: "",
          almuerzo: "",
          cena: "",
        }
      })
      setMenu(emptyMenu)
    }
  }, [])

  const handleRecipeChange = (day: string, meal: string, recipeId: string) => {
    setMenu((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [meal]: recipeId,
      },
    }))
    setSaved(false)
  }

  const handleSave = () => {
    localStorage.setItem("weeklyMenu", JSON.stringify(menu))
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleClear = () => {
    const emptyMenu: WeeklyMenu = {}
    daysOfWeek.forEach((day) => {
      emptyMenu[day.id] = {
        desayuno: "",
        almuerzo: "",
        cena: "",
      }
    })
    setMenu(emptyMenu)
    localStorage.removeItem("weeklyMenu")
  }

  const getRecipeTitle = (recipeId: string) => {
    const recipe = availableRecipes.find((r) => r.id === recipeId)
    return recipe?.title || ""
  }

  return (
    <div className="min-h-screen bg-background max-w-lg mx-auto pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border/30">
        <div className="px-4 h-14 flex items-center justify-between">
          <button
            onClick={() => router.back()}
            className="w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-serif text-lg font-semibold text-foreground">
            Menu Semanal
          </h1>
          <div className="w-10" />
        </div>
      </header>

      <main className="px-4 py-6">
        {/* Action buttons */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={handleSave}
            className={`flex-1 h-11 rounded-xl font-medium flex items-center justify-center gap-2 transition-colors ${
              saved
                ? "bg-green-600 text-white"
                : "bg-primary text-primary-foreground hover:bg-primary/90"
            }`}
          >
            <Save className="w-4 h-4" />
            {saved ? "Guardado!" : "Guardar Menu"}
          </button>
          <button
            onClick={handleClear}
            className="h-11 px-4 rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors flex items-center gap-2"
          >
            <Trash2 className="w-4 h-4" />
            Limpiar
          </button>
        </div>

        {/* Calendar Grid */}
        <div className="space-y-4">
          {daysOfWeek.map((day) => (
            <div
              key={day.id}
              className="bg-card rounded-2xl p-4 border border-border/50 shadow-sm"
            >
              <h3 className="font-serif text-lg font-semibold text-card-foreground mb-3">
                {day.label}
              </h3>
              <div className="space-y-3">
                {mealTypes.map((meal) => (
                  <div key={meal.id} className="flex items-center gap-3">
                    <span className="w-20 text-sm text-muted-foreground flex-shrink-0">
                      {meal.label}
                    </span>
                    <select
                      value={menu[day.id]?.[meal.id] || ""}
                      onChange={(e) =>
                        handleRecipeChange(day.id, meal.id, e.target.value)
                      }
                      className="flex-1 h-10 px-3 rounded-xl bg-secondary border-0 text-sm text-foreground focus:ring-2 focus:ring-primary outline-none appearance-none cursor-pointer"
                    >
                      <option value="">Seleccionar receta...</option>
                      {availableRecipes.map((recipe) => (
                        <option key={recipe.id} value={recipe.id}>
                          {recipe.title}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>

      <BottomNavigation />
    </div>
  )
}
