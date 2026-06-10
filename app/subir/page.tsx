"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, ArrowRight, Camera, Plus, X, Check, Loader2 } from "lucide-react"
import { BottomNavigation } from "@/components/bottom-navigation"
import { createClient } from "@/lib/supabase/client"

const occasions = [
  "Navidad",
  "Domingos",
  "Cumpleanos",
  "Fiestas Patrias",
  "Semana Santa",
  "Dia de Muertos",
  "Ano Nuevo",
  "Dia a dia",
]

const countries = [
  { name: "Mexico", flag: "MX" },
  { name: "Argentina", flag: "AR" },
  { name: "Colombia", flag: "CO" },
  { name: "Peru", flag: "PE" },
  { name: "Chile", flag: "CL" },
  { name: "Venezuela", flag: "VE" },
  { name: "Espana", flag: "ES" },
  { name: "Cuba", flag: "CU" },
]

export default function SubirPage() {
  const router = useRouter()
  const supabase = createClient()
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [user, setUser] = useState<{ id: string } | null>(null)
  const [formData, setFormData] = useState({
    title: "",
    taughtBy: "",
    taughtByRelation: "",
    country: "Mexico",
    occasion: "",
    ingredients: [""],
    instructions: "",
    image: null as string | null,
  })

  const totalSteps = 4

  useEffect(() => {
    async function checkUser() {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/auth/login')
        return
      }
      setUser(user)
    }
    checkUser()
  }, [supabase, router])

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1)
  }

  const handleBack = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleSubmit = async () => {
    if (!user) {
      router.push('/auth/login')
      return
    }

    setIsSubmitting(true)
    
    try {
      const { error } = await supabase.from('recipes').insert({
        user_id: user.id,
        title: formData.title,
        taught_by: formData.taughtBy,
        taught_by_relation: formData.taughtByRelation || null,
        country: formData.country,
        occasion: formData.occasion || null,
        ingredients: formData.ingredients.filter(i => i.trim() !== ''),
        instructions: formData.instructions,
        image_url: formData.image,
        is_public: true,
      })

      if (error) {
        console.log("[v0] Error creating recipe:", error)
        alert("Error al crear la receta: " + error.message)
        return
      }

      router.push("/")
    } catch (err) {
      console.log("[v0] Submit error:", err)
      alert("Error al crear la receta")
    } finally {
      setIsSubmitting(false)
    }
  }

  const addIngredient = () => {
    setFormData({
      ...formData,
      ingredients: [...formData.ingredients, ""],
    })
  }

  const updateIngredient = (index: number, value: string) => {
    const newIngredients = [...formData.ingredients]
    newIngredients[index] = value
    setFormData({ ...formData, ingredients: newIngredients })
  }

  const removeIngredient = (index: number) => {
    const newIngredients = formData.ingredients.filter((_, i) => i !== index)
    setFormData({ ...formData, ingredients: newIngredients })
  }

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.title.trim() !== ""
      case 2:
        return formData.taughtBy.trim() !== ""
      case 3:
        return formData.ingredients.some((i) => i.trim() !== "")
      case 4:
        return formData.instructions.trim() !== ""
      default:
        return true
    }
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background max-w-lg mx-auto relative pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border/30">
        <div className="px-4 h-14 flex items-center justify-between">
          <button
            onClick={step > 1 ? handleBack : () => router.back()}
            className="w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-serif text-lg font-semibold text-foreground">
            Nueva Receta
          </h1>
          <div className="w-10" />
        </div>

        {/* Progress Bar */}
        <div className="px-4 pb-3">
          <div className="flex gap-2">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div
                key={i}
                className={`h-1 flex-1 rounded-full transition-colors ${
                  i < step ? "bg-primary" : "bg-secondary"
                }`}
              />
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-2 text-center">
            Paso {step} de {totalSteps}
          </p>
        </div>
      </header>

      <main className="p-4">
        {/* Step 1: Basic Info */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-serif text-xl font-semibold text-foreground mb-2">
                Informacion basica
              </h2>
              <p className="text-sm text-muted-foreground">
                Cuentanos sobre esta receta familiar
              </p>
            </div>

            {/* Photo Upload */}
            <div className="aspect-[4/3] bg-secondary rounded-2xl border-2 border-dashed border-border flex flex-col items-center justify-center gap-3 cursor-pointer hover:bg-secondary/80 transition-colors">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                <Camera className="w-7 h-7 text-muted-foreground" />
              </div>
              <p className="text-sm text-muted-foreground">Toca para agregar foto</p>
            </div>

            {/* Title */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Nombre de la receta *
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Ej: Tamales de la abuela"
                className="w-full h-12 px-4 rounded-xl bg-secondary border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
            </div>

            {/* Country */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Pais de origen
              </label>
              <div className="flex flex-wrap gap-2">
                {countries.map((country) => (
                  <button
                    key={country.name}
                    onClick={() => setFormData({ ...formData, country: country.name })}
                    className={`px-3 py-2 rounded-full text-sm flex items-center gap-1.5 transition-all ${
                      formData.country === country.name
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <span>{country.flag}</span>
                    <span>{country.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Occasion */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Ocasion especial
              </label>
              <div className="flex flex-wrap gap-2">
                {occasions.map((occasion) => (
                  <button
                    key={occasion}
                    onClick={() => setFormData({ ...formData, occasion })}
                    className={`px-3 py-2 rounded-full text-sm transition-all ${
                      formData.occasion === occasion
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {occasion}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Who taught you */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-serif text-xl font-semibold text-foreground mb-2">
                La historia detras
              </h2>
              <p className="text-sm text-muted-foreground">
                Las mejores recetas vienen con historias
              </p>
            </div>

            <div className="bg-secondary/60 rounded-2xl p-6 border border-border/30">
              <label className="text-sm font-medium text-foreground block mb-4">
                Quien te enseno esta receta? *
              </label>
              <input
                type="text"
                value={formData.taughtBy}
                onChange={(e) => setFormData({ ...formData, taughtBy: e.target.value })}
                placeholder="Ej: Mi abuela Rosa"
                className="w-full h-12 px-4 rounded-xl bg-card border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 font-serif text-lg"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Que relacion tienes con esta persona?
              </label>
              <div className="flex flex-wrap gap-2">
                {["Abuela", "Abuelo", "Mama", "Papa", "Tia", "Tio", "Bisabuela", "Suegra", "Amiga de la familia"].map(
                  (relation) => (
                    <button
                      key={relation}
                      onClick={() => setFormData({ ...formData, taughtByRelation: relation })}
                      className={`px-3 py-2 rounded-full text-sm transition-all ${
                        formData.taughtByRelation === relation
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {relation}
                    </button>
                  )
                )}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Ingredients */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-serif text-xl font-semibold text-foreground mb-2">
                Ingredientes
              </h2>
              <p className="text-sm text-muted-foreground">
                Lista todos los ingredientes necesarios
              </p>
            </div>

            <div className="space-y-3">
              {formData.ingredients.map((ingredient, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    value={ingredient}
                    onChange={(e) => updateIngredient(index, e.target.value)}
                    placeholder={`Ingrediente ${index + 1}`}
                    className="flex-1 h-12 px-4 rounded-xl bg-secondary border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                  />
                  {formData.ingredients.length > 1 && (
                    <button
                      onClick={() => removeIngredient(index)}
                      className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground hover:text-destructive transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={addIngredient}
              className="w-full h-12 rounded-xl border-2 border-dashed border-border flex items-center justify-center gap-2 text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors"
            >
              <Plus className="w-5 h-5" />
              <span>Agregar ingrediente</span>
            </button>
          </div>
        )}

        {/* Step 4: Instructions */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="font-serif text-xl font-semibold text-foreground mb-2">
                Preparacion
              </h2>
              <p className="text-sm text-muted-foreground">
                Describe paso a paso como preparar esta receta
              </p>
            </div>

            <textarea
              value={formData.instructions}
              onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
              placeholder="Escribe las instrucciones de preparacion..."
              rows={10}
              className="w-full px-4 py-3 rounded-xl bg-secondary border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
            />
          </div>
        )}
      </main>

      {/* Bottom Action */}
      <div className="fixed bottom-20 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent">
        <div className="max-w-lg mx-auto">
          <button
            onClick={step === totalSteps ? handleSubmit : handleNext}
            disabled={!canProceed() || isSubmitting}
            className="w-full h-14 rounded-2xl bg-primary text-primary-foreground font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-[0.98]"
          >
            {isSubmitting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : step === totalSteps ? (
              <>
                <Check className="w-5 h-5" />
                <span>Publicar receta</span>
              </>
            ) : (
              <>
                <span>Continuar</span>
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>
      </div>

      <BottomNavigation />
    </div>
  )
}
