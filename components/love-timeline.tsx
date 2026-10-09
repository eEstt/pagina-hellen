"use client"

import { useState } from "react"
import { Heart, Calendar, MessageCircle, Gift } from "lucide-react"

const timelineEvents = [
  {
  icon: MessageCircle,
  title: "El día que te volví a ver",
  description: "Ese día mi vida cambió. Tu sonrisa, tus ojos y tu voz volvieron a iluminar mi mundo de una forma que nunca olvidaré.",
  date: "El día más especial de mi vida",
},
  {
  icon: Calendar,
  title: "Cada día juntos",
  description: "Cada amanecer que he vivido y sigo viviendo a tu lado es una bendición de Dios, algo que deseo conservar eternamente sin importar las circunstancias de la vida.",
  date: "Siempre",
},
  {
  icon: Gift,
  title: "El futuro contigo",
  description: "Quiero seguir escribiendo historias contigo, una tras otra. Quiero que seas siempre la razón detrás del sentimiento más hermoso que existe y que puedo sentir: el amor.",
  date: "Por siempre",
},
]

export function LoveTimeline() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <div className="relative">
      {/* Línea vertical central */}
      <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/20 via-primary to-primary/20 transform -translate-x-1/2 hidden md:block" />

      <div className="space-y-8 md:space-y-12">
        {timelineEvents.map((event, index) => {
          const Icon = event.icon
          const isLeft = index % 2 === 0
          const isHovered = hoveredIndex === index

          return (
            <div
              key={index}
              className={`relative flex flex-col md:flex-row items-center gap-4 md:gap-8 ${
                isLeft ? "md:flex-row" : "md:flex-row-reverse"
              }`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Contenido */}
              <div
                className={`flex-1 ${isLeft ? "md:text-right" : "md:text-left"}`}
              >
                <div
                  className={`p-6 rounded-2xl bg-card border transition-all duration-500 cursor-pointer ${
                    isHovered
                      ? "shadow-xl border-primary scale-105 bg-primary/5"
                      : "shadow-md border-border/50 hover:shadow-lg"
                  }`}
                >
                  <span className="text-sm text-primary font-medium">
                    {event.date}
                  </span>
                  <h3 className="text-xl font-serif text-foreground mt-2 mb-3">
                    {event.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>

              {/* Icono central */}
              <div
                className={`relative z-10 flex items-center justify-center w-14 h-14 rounded-full transition-all duration-500 ${
                  isHovered
                    ? "bg-primary text-primary-foreground scale-125 shadow-lg"
                    : "bg-secondary text-secondary-foreground"
                }`}
              >
                <Icon className="w-6 h-6" />
              </div>

              {/* Espacio para el otro lado en desktop */}
              <div className="flex-1 hidden md:block" />
            </div>
          )
        })}
      </div>
    </div>
  )
}
