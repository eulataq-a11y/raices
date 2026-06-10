"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Heart, Bookmark, Clock, Users, ChefHat, Share2 } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { BottomNavigation } from "@/components/bottom-navigation"
import { RecipeImageCarousel } from "@/components/recipe-image-carousel"

interface RecipeImage {
  url: string
  alt: string
}

interface Recipe {
  id: string
  title: string
  description: string | null
  images: RecipeImage[]
  taught_by: string
  taught_by_relation: string | null
  country: string
  occasion: string | null
  category: string | null
  ingredients: { item: string; quantity: string }[]
  instructions: string | null
  prep_time: number | null
  cook_time: number | null
  servings: number | null
  user_id: string
  created_at: string
  profiles?: {
    full_name: string | null
    avatar_url: string | null
  }
}

// Demo recipes with multiple accurate images per recipe
const demoRecipes: Record<string, Recipe> = {
  "paella-valenciana": {
    id: "paella-valenciana",
    title: "Paella Valenciana",
    description: "La autentica paella valenciana con pollo, conejo, garrofon, ferraura y romero. Una receta transmitida de generacion en generacion en nuestra familia desde Valencia.",
    images: [
      { url: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?w=800&h=600&fit=crop", alt: "Paella valenciana tradicional" },
      { url: "https://images.unsplash.com/photo-1515443961218-a51367888e4b?w=800&h=600&fit=crop", alt: "Paella con mariscos" },
      { url: "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=800&h=600&fit=crop", alt: "Paella cocinandose" },
      { url: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=800&h=600&fit=crop", alt: "Arroz con azafran" },
    ],
    taught_by: "Abuela Carmen",
    taught_by_relation: "Abuela",
    country: "Espana",
    occasion: "Domingos",
    category: "Arroces",
    ingredients: [
      { item: "Arroz bomba", quantity: "400g" },
      { item: "Pollo troceado", quantity: "500g" },
      { item: "Conejo troceado", quantity: "300g" },
      { item: "Judias verdes", quantity: "200g" },
      { item: "Garrofon", quantity: "100g" },
      { item: "Tomate rallado", quantity: "2 unidades" },
      { item: "Pimenton dulce", quantity: "1 cucharadita" },
      { item: "Azafran", quantity: "unas hebras" },
      { item: "Aceite de oliva virgen extra", quantity: "100ml" },
      { item: "Caldo de pollo", quantity: "1.2L" },
      { item: "Romero fresco", quantity: "1 rama" },
      { item: "Sal", quantity: "al gusto" },
    ],
    instructions: "1. Calentar el aceite en la paellera y dorar el pollo y el conejo.\n\n2. Anadir las judias verdes y el garrofon, sofreir unos minutos.\n\n3. Hacer un hueco en el centro, anadir el tomate rallado y el pimenton. Sofreir sin quemar.\n\n4. Anadir el caldo caliente, el azafran y el romero. Cocer 20 minutos.\n\n5. Subir el fuego, anadir el arroz distribuyendolo bien. Cocer 18-20 minutos sin remover.\n\n6. Dejar reposar 5 minutos tapada con un pano antes de servir.",
    prep_time: 30,
    cook_time: 45,
    servings: 6,
    user_id: "demo",
    created_at: new Date().toISOString(),
    profiles: { full_name: "Carlos Martinez", avatar_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face" },
  },
  "tortilla-de-patatas": {
    id: "tortilla-de-patatas",
    title: "Tortilla de Patatas",
    description: "La clasica tortilla espanola con patatas confitadas y cebolla caramelizada. El secreto esta en la coccion lenta de las patatas.",
    images: [
      { url: "https://images.unsplash.com/photo-1599866997399-63d0b5aad066?w=800&h=600&fit=crop", alt: "Tortilla espanola cortada" },
      { url: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=800&h=600&fit=crop", alt: "Tortilla de patatas entera" },
      { url: "https://images.unsplash.com/photo-1607116667981-fd6e54ce7c9f?w=800&h=600&fit=crop", alt: "Huevos para tortilla" },
      { url: "https://images.unsplash.com/photo-1518977676601-b53f82ber43?w=800&h=600&fit=crop", alt: "Patatas fritas" },
    ],
    taught_by: "Bisabuela Pilar",
    taught_by_relation: "Bisabuela",
    country: "Espana",
    occasion: "Cualquier dia",
    category: "Huevos",
    ingredients: [
      { item: "Patatas", quantity: "1kg" },
      { item: "Huevos grandes", quantity: "6 unidades" },
      { item: "Cebolla", quantity: "1 grande" },
      { item: "Aceite de oliva virgen extra", quantity: "300ml" },
      { item: "Sal", quantity: "al gusto" },
    ],
    instructions: "1. Pelar y cortar las patatas en rodajas finas. Picar la cebolla.\n\n2. Confitar las patatas y la cebolla en abundante aceite a fuego medio-bajo durante 25-30 minutos.\n\n3. Escurrir bien las patatas, reservando el aceite.\n\n4. Batir los huevos con sal y mezclar con las patatas.\n\n5. Calentar un poco de aceite en sarten antiadherente. Verter la mezcla.\n\n6. Cuajar por un lado, dar la vuelta con ayuda de un plato y terminar de cuajar al gusto.",
    prep_time: 15,
    cook_time: 40,
    servings: 4,
    user_id: "demo",
    created_at: new Date().toISOString(),
    profiles: { full_name: "Maria Lopez", avatar_url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face" },
  },
  "gazpacho-andaluz": {
    id: "gazpacho-andaluz",
    title: "Gazpacho Andaluz",
    description: "Sopa fria de tomate tipica de Andalucia. Refrescante, nutritiva y perfecta para los calurosos veranos espanoles.",
    images: [
      { url: "https://images.unsplash.com/photo-1529566652340-2c41a1eb6d93?w=800&h=600&fit=crop", alt: "Gazpacho servido" },
      { url: "https://images.unsplash.com/photo-1546554137-f86b9593a222?w=800&h=600&fit=crop", alt: "Gazpacho con verduras" },
      { url: "https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=800&h=600&fit=crop", alt: "Tomates frescos" },
      { url: "https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?w=800&h=600&fit=crop", alt: "Ingredientes gazpacho" },
    ],
    taught_by: "Tia Rocio",
    taught_by_relation: "Tia",
    country: "Espana",
    occasion: "Verano",
    category: "Sopas",
    ingredients: [
      { item: "Tomates maduros", quantity: "1kg" },
      { item: "Pepino", quantity: "1 pequeno" },
      { item: "Pimiento verde", quantity: "1/2 unidad" },
      { item: "Diente de ajo", quantity: "1 pequeno" },
      { item: "Pan del dia anterior", quantity: "100g" },
      { item: "Aceite de oliva virgen extra", quantity: "100ml" },
      { item: "Vinagre de Jerez", quantity: "2 cucharadas" },
      { item: "Sal", quantity: "al gusto" },
      { item: "Agua fria", quantity: "150ml" },
    ],
    instructions: "1. Lavar y trocear los tomates, pepino, pimiento y ajo.\n\n2. Remojar el pan en agua.\n\n3. Triturar todos los ingredientes con la batidora hasta conseguir una textura fina.\n\n4. Con la batidora en marcha, anadir el aceite en hilo.\n\n5. Colar si se desea una textura mas fina.\n\n6. Rectificar de sal y vinagre. Servir muy frio con tropezones de verduras picadas.",
    prep_time: 20,
    cook_time: 0,
    servings: 6,
    user_id: "demo",
    created_at: new Date().toISOString(),
    profiles: { full_name: "Ana Garcia", avatar_url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face" },
  },
  "fabada-asturiana": {
    id: "fabada-asturiana",
    title: "Fabada Asturiana",
    description: "El plato mas emblematico de Asturias. Fabes de la granja con compangu (chorizo, morcilla y lacon). Ideal para dias frios.",
    images: [
      { url: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&h=600&fit=crop", alt: "Fabada asturiana" },
      { url: "https://images.unsplash.com/photo-1515516969-d4008cc6241a?w=800&h=600&fit=crop", alt: "Guiso de alubias" },
      { url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop", alt: "Embutidos espanoles" },
      { url: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=800&h=600&fit=crop", alt: "Cocido tradicional" },
    ],
    taught_by: "Abuelo Manuel",
    taught_by_relation: "Abuelo",
    country: "Espana",
    occasion: "Invierno",
    category: "Legumbres",
    ingredients: [
      { item: "Fabes asturianas", quantity: "500g" },
      { item: "Chorizo asturiano", quantity: "2 unidades" },
      { item: "Morcilla asturiana", quantity: "2 unidades" },
      { item: "Lacon", quantity: "200g" },
      { item: "Tocino", quantity: "100g" },
      { item: "Azafran", quantity: "unas hebras" },
      { item: "Sal", quantity: "al gusto" },
      { item: "Laurel", quantity: "1 hoja" },
    ],
    instructions: "1. Poner las fabes en remojo la noche anterior con agua fria.\n\n2. Escurrir y poner en olla grande con agua fria que las cubra. Anadir el lacon y tocino.\n\n3. Llevar a ebullicion y espumar. Anadir el azafran y laurel.\n\n4. Cocer a fuego muy suave 2-3 horas, anadiendo agua fria si hace falta (siempre que las cubra).\n\n5. Anadir el chorizo y la morcilla en la ultima hora.\n\n6. Dejar reposar fuera del fuego antes de servir. Esta mejor de un dia para otro.",
    prep_time: 20,
    cook_time: 180,
    servings: 6,
    user_id: "demo",
    created_at: new Date().toISOString(),
    profiles: { full_name: "Pedro Fernandez", avatar_url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face" },
  },
  "croquetas-caseras": {
    id: "croquetas-caseras",
    title: "Croquetas Caseras de Jamon",
    description: "Croquetas cremosas de jamon iberico con bechamel casera. El aperitivo perfecto que no puede faltar en ninguna celebracion familiar.",
    images: [
      { url: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=800&h=600&fit=crop", alt: "Croquetas de jamon" },
      { url: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&h=600&fit=crop", alt: "Croquetas caseras" },
      { url: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=600&fit=crop", alt: "Aperitivos espanoles" },
      { url: "https://images.unsplash.com/photo-1551782450-17144efb9c50?w=800&h=600&fit=crop", alt: "Tapas variadas" },
    ],
    taught_by: "Abuela Teresa",
    taught_by_relation: "Abuela",
    country: "Espana",
    occasion: "Fiestas",
    category: "Aperitivos",
    ingredients: [
      { item: "Jamon iberico picado", quantity: "150g" },
      { item: "Leche entera", quantity: "500ml" },
      { item: "Mantequilla", quantity: "50g" },
      { item: "Harina", quantity: "50g" },
      { item: "Nuez moscada", quantity: "una pizca" },
      { item: "Huevos batidos", quantity: "2 unidades" },
      { item: "Pan rallado", quantity: "200g" },
      { item: "Aceite de oliva para freir", quantity: "abundante" },
      { item: "Sal", quantity: "al gusto" },
    ],
    instructions: "1. Hacer una bechamel: derretir mantequilla, anadir harina y tostar. Anadir leche poco a poco sin parar de remover.\n\n2. Cocer 10 minutos removiendo. Anadir nuez moscada, sal y el jamon picado.\n\n3. Verter en bandeja, cubrir con film a contacto y refrigerar minimo 4 horas.\n\n4. Formar croquetas con las manos enharinadas.\n\n5. Pasar por huevo batido y pan rallado dos veces.\n\n6. Freir en aceite caliente (180C) hasta dorar. Escurrir sobre papel absorbente.",
    prep_time: 30,
    cook_time: 20,
    servings: 30,
    user_id: "demo",
    created_at: new Date().toISOString(),
    profiles: { full_name: "Laura Ruiz", avatar_url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face" },
  },
  "cocido-madrileno": {
    id: "cocido-madrileno",
    title: "Cocido Madrileno",
    description: "El plato tradicional de Madrid servido en tres vuelcos: sopa, garbanzos con verduras, y carnes. Una comida completa y reconfortante.",
    images: [
      { url: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=800&h=600&fit=crop", alt: "Cocido madrileno" },
      { url: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&h=600&fit=crop", alt: "Garbanzos con verduras" },
      { url: "https://images.unsplash.com/photo-1515516969-d4008cc6241a?w=800&h=600&fit=crop", alt: "Guiso tradicional" },
      { url: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&h=600&fit=crop", alt: "Carnes del cocido" },
    ],
    taught_by: "Bisabuelo Antonio",
    taught_by_relation: "Bisabuelo",
    country: "Espana",
    occasion: "Domingos",
    category: "Legumbres",
    ingredients: [
      { item: "Garbanzos", quantity: "400g" },
      { item: "Morcillo de ternera", quantity: "300g" },
      { item: "Hueso de jamon", quantity: "1 unidad" },
      { item: "Tocino", quantity: "100g" },
      { item: "Chorizo", quantity: "1 unidad" },
      { item: "Morcilla", quantity: "1 unidad" },
      { item: "Gallina o pollo", quantity: "1/4 unidad" },
      { item: "Patatas", quantity: "4 medianas" },
      { item: "Repollo", quantity: "1/4 unidad" },
      { item: "Zanahorias", quantity: "2 unidades" },
      { item: "Fideos finos", quantity: "100g" },
      { item: "Sal", quantity: "al gusto" },
    ],
    instructions: "1. Poner los garbanzos en remojo la noche anterior.\n\n2. En olla grande, poner agua a hervir con las carnes (menos chorizo y morcilla), hueso y tocino. Espumar.\n\n3. Anadir los garbanzos escurridos cuando rompa a hervir. Cocer 2 horas a fuego suave.\n\n4. Anadir las verduras (patatas, repollo, zanahorias) y el chorizo. Cocer 30 minutos mas. Anadir la morcilla los ultimos 15 minutos.\n\n5. Colar el caldo y cocer los fideos en el.\n\n6. Servir en tres vuelcos: primero la sopa, luego garbanzos y verduras, finalmente las carnes troceadas.",
    prep_time: 30,
    cook_time: 180,
    servings: 8,
    user_id: "demo",
    created_at: new Date().toISOString(),
    profiles: { full_name: "Javier Sanchez", avatar_url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face" },
  },
  "pulpo-gallego": {
    id: "pulpo-gallego",
    title: "Pulpo a la Gallega",
    description: "El pulpo a feira, tierno y sabroso, servido sobre cachelos con pimenton de la Vera y aceite de oliva. Un clasico de Galicia.",
    images: [
      { url: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&h=600&fit=crop", alt: "Pulpo a la gallega" },
      { url: "https://images.unsplash.com/photo-1579631542720-3a87824fff86?w=800&h=600&fit=crop", alt: "Plato de pulpo" },
      { url: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800&h=600&fit=crop", alt: "Marisco fresco" },
    ],
    taught_by: "Abuela Dolores",
    taught_by_relation: "Abuela",
    country: "Espana",
    occasion: "Fiestas",
    category: "Mariscos",
    ingredients: [
      { item: "Pulpo fresco o congelado", quantity: "1.5kg" },
      { item: "Patatas", quantity: "500g" },
      { item: "Pimenton de la Vera", quantity: "1 cucharada" },
      { item: "Aceite de oliva virgen extra", quantity: "100ml" },
      { item: "Sal gruesa", quantity: "al gusto" },
    ],
    instructions: "1. Si el pulpo es fresco, congelarlo 48h para ablandarlo. Si es congelado, descongelar.\n\n2. Hervir agua abundante. Sumergir el pulpo tres veces para que encoja.\n\n3. Cocer 45-60 minutos hasta que este tierno. Pinchar para comprobar.\n\n4. Cocer las patatas en el agua del pulpo.\n\n5. Cortar el pulpo con tijeras sobre las patatas.\n\n6. Aliñar con sal gruesa, pimenton y un buen chorro de aceite de oliva.",
    prep_time: 15,
    cook_time: 60,
    servings: 4,
    user_id: "demo",
    created_at: new Date().toISOString(),
    profiles: { full_name: "Rosa Martinez", avatar_url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face" },
  },
  "churros-chocolate": {
    id: "churros-chocolate",
    title: "Churros con Chocolate",
    description: "Los tradicionales churros espanoles, crujientes por fuera y tiernos por dentro, acompanados de chocolate caliente espeso para mojar.",
    images: [
      { url: "https://images.unsplash.com/photo-1624371414361-e670edf4898f?w=800&h=600&fit=crop", alt: "Churros con chocolate" },
      { url: "https://images.unsplash.com/photo-1551782450-17144efb9c50?w=800&h=600&fit=crop", alt: "Churros recien hechos" },
      { url: "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=800&h=600&fit=crop", alt: "Chocolate caliente" },
      { url: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&h=600&fit=crop", alt: "Desayuno espanol" },
    ],
    taught_by: "Abuela Concha",
    taught_by_relation: "Abuela",
    country: "Espana",
    occasion: "Desayuno",
    category: "Postres",
    ingredients: [
      { item: "Harina de trigo", quantity: "250g" },
      { item: "Agua", quantity: "250ml" },
      { item: "Sal", quantity: "1 pizca" },
      { item: "Aceite de oliva suave para freir", quantity: "abundante" },
      { item: "Chocolate negro", quantity: "200g" },
      { item: "Leche entera", quantity: "300ml" },
      { item: "Maicena", quantity: "1 cucharada" },
      { item: "Azucar", quantity: "50g" },
    ],
    instructions: "1. Hervir el agua con la sal. Retirar del fuego y anadir la harina de golpe. Remover energicamente.\n\n2. Dejar enfriar un poco y poner en churrera o manga pastelera con boquilla rizada.\n\n3. Freir en aceite caliente (180C) formando espirales. Dorar por ambos lados.\n\n4. Escurrir y espolvorear con azucar.\n\n5. Para el chocolate: calentar leche con chocolate troceado. Anadir maicena diluida en un poco de leche fria.\n\n6. Cocer removiendo hasta espesar. Servir caliente para mojar los churros.",
    prep_time: 20,
    cook_time: 15,
    servings: 4,
    user_id: "demo",
    created_at: new Date().toISOString(),
    profiles: { full_name: "Carmen Ruiz", avatar_url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face" },
  },
}

export default function RecipeDetailPage() {
  const params = useParams()
  const router = useRouter()
  const recipeId = params.id as string
  const [recipe, setRecipe] = useState<Recipe | null>(null)
  const [loading, setLoading] = useState(true)
  const [isLiked, setIsLiked] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [likesCount, setLikesCount] = useState(0)
  const supabase = createClient()

  useEffect(() => {
    async function fetchRecipe() {
      // Check if it's a demo recipe first
      if (demoRecipes[recipeId]) {
        setRecipe(demoRecipes[recipeId])
        setLikesCount(Math.floor(Math.random() * 500) + 100)
        setLoading(false)
        return
      }

      // Try to fetch from database
      const { data, error } = await supabase
        .from("recipes")
        .select(`*, profiles:user_id (full_name, avatar_url)`)
        .eq("id", recipeId)
        .single()

      if (error || !data) {
        setLoading(false)
        return
      }

      // Convert old single image format to array format
      const recipeData = data as any
      const images = recipeData.images || (recipeData.image_url ? [{ url: recipeData.image_url, alt: recipeData.title }] : [])
      
      setRecipe({ ...recipeData, images } as Recipe)
      
      // Get likes count
      const { count } = await supabase
        .from("recipe_likes")
        .select("*", { count: "exact", head: true })
        .eq("recipe_id", recipeId)
      setLikesCount(count || 0)

      // Check if current user liked/saved
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        const { data: likeData } = await supabase
          .from("recipe_likes")
          .select("id")
          .eq("recipe_id", recipeId)
          .eq("user_id", user.id)
          .single()
        setIsLiked(!!likeData)

        const { data: saveData } = await supabase
          .from("recipe_saves")
          .select("id")
          .eq("recipe_id", recipeId)
          .eq("user_id", user.id)
          .single()
        setIsSaved(!!saveData)
      }

      setLoading(false)
    }

    fetchRecipe()
  }, [recipeId, supabase])

  const handleLike = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push("/auth/login")
      return
    }

    if (recipeId in demoRecipes) {
      setIsLiked(!isLiked)
      setLikesCount(isLiked ? likesCount - 1 : likesCount + 1)
      return
    }

    if (isLiked) {
      await supabase.from("recipe_likes").delete().eq("recipe_id", recipeId).eq("user_id", user.id)
      setLikesCount(likesCount - 1)
    } else {
      await supabase.from("recipe_likes").insert({ recipe_id: recipeId, user_id: user.id })
      setLikesCount(likesCount + 1)
    }
    setIsLiked(!isLiked)
  }

  const handleSave = async () => {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      router.push("/auth/login")
      return
    }

    if (recipeId in demoRecipes) {
      setIsSaved(!isSaved)
      return
    }

    if (isSaved) {
      await supabase.from("recipe_saves").delete().eq("recipe_id", recipeId).eq("user_id", user.id)
    } else {
      await supabase.from("recipe_saves").insert({ recipe_id: recipeId, user_id: user.id })
    }
    setIsSaved(!isSaved)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background max-w-lg mx-auto flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!recipe) {
    return (
      <div className="min-h-screen bg-background max-w-lg mx-auto flex flex-col items-center justify-center p-6">
        <p className="text-muted-foreground mb-4">Receta no encontrada</p>
        <Link href="/" className="text-primary hover:underline">
          Volver al inicio
        </Link>
      </div>
    )
  }

  const defaultImage = "https://images.unsplash.com/photo-1495521821757-a1efb6729352?w=800&h=600&fit=crop"
  const recipeImages = recipe.images.length > 0 ? recipe.images : [{ url: defaultImage, alt: recipe.title }]

  return (
    <div className="min-h-screen bg-background max-w-lg mx-auto pb-24">
      {/* Hero Image Carousel */}
      <div className="relative">
        <RecipeImageCarousel images={recipeImages} title={recipe.title} />
        
        {/* Back button */}
        <button
          onClick={() => router.back()}
          className="absolute top-4 left-4 w-10 h-10 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center shadow-lg z-20"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        {/* Share button */}
        <button className="absolute top-4 right-16 w-10 h-10 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center shadow-lg z-20">
          <Share2 className="w-5 h-5" />
        </button>

        {/* Occasion badge */}
        {recipe.occasion && (
          <div className="absolute bottom-16 left-4 z-20">
            <span className="px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-sm font-medium">
              {recipe.occasion}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="px-5 -mt-6 relative">
        {/* Title and meta */}
        <div className="bg-card rounded-3xl p-5 shadow-lg border border-border/50">
          <h1 className="font-serif text-2xl font-bold text-card-foreground mb-2 text-balance">
            {recipe.title}
          </h1>

          {/* Stats */}
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
            {recipe.prep_time && (
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {recipe.prep_time + (recipe.cook_time || 0)} min
              </span>
            )}
            {recipe.servings && (
              <span className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                {recipe.servings} personas
              </span>
            )}
            {recipe.category && (
              <span className="flex items-center gap-1">
                <ChefHat className="w-4 h-4" />
                {recipe.category}
              </span>
            )}
          </div>

          {/* Like and Save */}
          <div className="flex items-center gap-4">
            <button
              onClick={handleLike}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary hover:bg-secondary/80 transition-colors"
            >
              <Heart className={`w-5 h-5 ${isLiked ? "fill-red-500 text-red-500" : ""}`} />
              <span>{likesCount}</span>
            </button>
            <button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary hover:bg-secondary/80 transition-colors"
            >
              <Bookmark className={`w-5 h-5 ${isSaved ? "fill-primary text-primary" : ""}`} />
              <span>{isSaved ? "Guardada" : "Guardar"}</span>
            </button>
          </div>
        </div>

        {/* Taught by section */}
        <div className="bg-secondary/60 rounded-2xl p-5 mt-4 border border-border/30">
          <p className="text-xs text-muted-foreground mb-1">Receta ensenada por</p>
          <p className="font-serif text-xl italic text-card-foreground">{recipe.taught_by}</p>
          {recipe.taught_by_relation && (
            <p className="text-sm text-muted-foreground mt-1">{recipe.taught_by_relation}</p>
          )}
        </div>

        {/* Description */}
        {recipe.description && (
          <div className="mt-6">
            <p className="text-muted-foreground leading-relaxed">{recipe.description}</p>
          </div>
        )}

        {/* Ingredients */}
        {recipe.ingredients && recipe.ingredients.length > 0 && (
          <div className="mt-8">
            <h2 className="font-serif text-xl font-semibold mb-4">Ingredientes</h2>
            <ul className="space-y-3">
              {recipe.ingredients.map((ing, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span>
                    <span className="font-medium">{ing.quantity}</span> {ing.item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Instructions */}
        {recipe.instructions && (
          <div className="mt-8">
            <h2 className="font-serif text-xl font-semibold mb-4">Preparacion</h2>
            <div className="space-y-4">
              {recipe.instructions.split("\n\n").map((step, idx) => (
                <div key={idx} className="flex gap-4">
                  <span className="w-7 h-7 rounded-full bg-primary text-primary-foreground text-sm font-medium flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </span>
                  <p className="text-muted-foreground leading-relaxed pt-0.5">{step.replace(/^\d+\.\s*/, '')}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Author */}
        {recipe.profiles && (
          <div className="mt-8 pt-6 border-t border-border">
            <p className="text-xs text-muted-foreground mb-2">Compartida por</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden bg-secondary">
                {recipe.profiles.avatar_url && (
                  <img
                    src={recipe.profiles.avatar_url}
                    alt={recipe.profiles.full_name || "Usuario"}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <span className="font-medium">{recipe.profiles.full_name || "Usuario anonimo"}</span>
            </div>
          </div>
        )}
      </div>

      <BottomNavigation />
    </div>
  )
}
