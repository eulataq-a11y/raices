"use client"

import { useState } from "react"
import Image from "next/image"
import { Plus, Users, ChevronRight, BookOpen, Lock } from "lucide-react"
import { BottomNavigation } from "@/components/bottom-navigation"

const familyGroups = [
  {
    id: 1,
    name: "Familia Martinez",
    members: 12,
    recipes: 34,
    image: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=200&h=200&fit=crop",
    lastActivity: "Hace 2 horas",
    isPrivate: true,
  },
  {
    id: 2,
    name: "Primas del Norte",
    members: 6,
    recipes: 18,
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=200&h=200&fit=crop",
    lastActivity: "Ayer",
    isPrivate: true,
  },
  {
    id: 3,
    name: "Recetas de Mama Grande",
    members: 24,
    recipes: 67,
    image: "https://images.unsplash.com/photo-1516733968668-dbdce39c0651?w=200&h=200&fit=crop",
    lastActivity: "Hace 3 dias",
    isPrivate: false,
  },
]

const invitations = [
  {
    id: 1,
    groupName: "Los Garcia - Cocina",
    invitedBy: "Tia Carmen",
    members: 8,
  },
]

export default function FamiliaPage() {
  const [activeTab, setActiveTab] = useState<"grupos" | "invitaciones">("grupos")

  return (
    <div className="min-h-screen bg-background max-w-lg mx-auto relative pb-24">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-lg border-b border-border/30">
        <div className="px-4 pt-4 pb-3">
          <div className="flex items-center justify-between mb-4">
            <h1 className="font-serif text-2xl font-bold text-foreground">Familia</h1>
            <button className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground">
              <Plus className="w-5 h-5" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab("grupos")}
              className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === "grupos"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground"
              }`}
            >
              Mis Grupos
            </button>
            <button
              onClick={() => setActiveTab("invitaciones")}
              className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all relative ${
                activeTab === "invitaciones"
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground"
              }`}
            >
              Invitaciones
              {invitations.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-accent text-accent-foreground text-xs flex items-center justify-center">
                  {invitations.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="p-4">
        {activeTab === "grupos" && (
          <div className="space-y-4">
            {/* Create New Group Card */}
            <button className="w-full p-4 rounded-2xl border-2 border-dashed border-border flex items-center gap-4 hover:border-primary/50 hover:bg-secondary/50 transition-all">
              <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center">
                <Plus className="w-6 h-6 text-muted-foreground" />
              </div>
              <div className="text-left">
                <p className="font-medium text-foreground">Crear nuevo grupo</p>
                <p className="text-sm text-muted-foreground">Invita a tu familia a compartir recetas</p>
              </div>
            </button>

            {/* Family Groups */}
            {familyGroups.map((group) => (
              <article
                key={group.id}
                className="bg-card rounded-2xl p-4 shadow-sm border border-border/50"
              >
                <div className="flex items-start gap-4">
                  <div className="relative w-14 h-14 rounded-2xl overflow-hidden flex-shrink-0">
                    <Image
                      src={group.image}
                      alt={group.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-card-foreground truncate">
                        {group.name}
                      </h3>
                      {group.isPrivate && (
                        <Lock className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                      )}
                    </div>
                    <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" />
                        {group.members}
                      </span>
                      <span className="flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5" />
                        {group.recipes} recetas
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      Actividad: {group.lastActivity}
                    </p>
                  </div>
                  <button className="w-10 h-10 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {activeTab === "invitaciones" && (
          <div className="space-y-4">
            {invitations.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-secondary mx-auto mb-4 flex items-center justify-center">
                  <Users className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground">No tienes invitaciones pendientes</p>
              </div>
            ) : (
              invitations.map((invitation) => (
                <article
                  key={invitation.id}
                  className="bg-card rounded-2xl p-4 shadow-sm border border-border/50"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                      <Users className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-card-foreground">
                        {invitation.groupName}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        Invitacion de {invitation.invitedBy}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 h-10 rounded-xl bg-secondary text-muted-foreground font-medium hover:bg-secondary/80 transition-colors">
                      Rechazar
                    </button>
                    <button className="flex-1 h-10 rounded-xl bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors">
                      Aceptar
                    </button>
                  </div>
                </article>
              ))
            )}
          </div>
        )}
      </main>

      <BottomNavigation />
    </div>
  )
}
