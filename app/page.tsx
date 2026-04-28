import { Header } from "@/components/header"
import { FamilyCookbooks } from "@/components/family-cookbooks"
import { RecipeFeed } from "@/components/recipe-feed"
import { BottomNavigation } from "@/components/bottom-navigation"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background max-w-lg mx-auto relative">
      <Header />
      <main>
        <FamilyCookbooks />
        <RecipeFeed />
      </main>
      <BottomNavigation />
    </div>
  )
}
