"use client"

import { useState } from "react"
import { Heart, Sparkles } from "lucide-react"

interface Promise {
  id: number
  title: string
  message: string
}

const promises: Promise[] = [
  {
    id: 1,
    title: "Promesa #1",
    message: "Prometo amarte cada día más, incluso cuando parezca imposible amar más de lo que ya te amo.",
  },
  {
    id: 2,
    title: "Promesa #2",
    message: "Prometo estar a tu lado en los momentos difíciles, ser tu refugio, tu fortaleza y el hombro en el que puedes llorar por cualquier cosa cuando lo necesites.",
  },
  {
    id: 3,
    title: "Promesa #3",
    message: "Prometo hacerte reír todos los días, porque tu sonrisa es lo más hermoso que existe.",
  },
  {
    id: 4,
    title: "Promesa #4",
    message: "Prometo escucharte siempre, con el corazón abierto y sin juzgarte nunca.",
  },
  {
    id: 5,
    title: "Promesa #5",
    message: "Prometo luchar por nosotros, por nuestros sueños y por el futuro que construiremos juntos.",
  },
  {
    id: 6,
    title: "Promesa #6",
    message: "Prometo respetarte y valorarte como la mujer increíble que eres.",
  },
  {
    id: 7,
    title: "Promesa #7",
    message: "Prometo nunca dejar de conquistarte, de sorprenderte y de recordarte lo especial que eres para mí.",
  },
  {
    id: 8,
    title: "Promesa #8",
    message: "Prometo ser honesto contigo siempre, porque mereces toda mi verdad.",
  },
  {
    id: 9,
    title: "Promesa #9",
    message: "Prometo apoyar tus sueños y metas, animarte a realizar todo lo que te propongas, estar ahí para celebrar cada logro y ayudarte a sobrepasar cualquier fracaso.",
  },
]

export function PromisesCards() {
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set())

  const toggleFlip = (id: number) => {
    setFlippedCards((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {promises.map((promise) => {
        const isFlipped = flippedCards.has(promise.id)
        
        return (
          <div
            key={promise.id}
            className="perspective-1000 h-64 cursor-pointer"
            onClick={() => toggleFlip(promise.id)}
          >
            <div
              className={`relative w-full h-full transition-transform duration-700 transform-style-3d ${
                isFlipped ? "rotate-y-180" : ""
              }`}
              style={{
                transformStyle: "preserve-3d",
                transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
              }}
            >
              {/* Front of card */}
              <div
                className="absolute inset-0 backface-hidden rounded-2xl border-2 border-primary/30 bg-gradient-to-br from-card via-card to-secondary/20 flex flex-col items-center justify-center gap-4 p-6 shadow-lg hover:shadow-xl hover:border-primary/50 transition-all"
                style={{ backfaceVisibility: "hidden" }}
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Heart className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-serif text-foreground">{promise.title}</h3>
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <Sparkles className="w-4 h-4" />
                  <span>Toca para revelar</span>
                  <Sparkles className="w-4 h-4" />
                </div>
              </div>

              {/* Back of card */}
              <div
                className="absolute inset-0 backface-hidden rounded-2xl border-2 border-primary bg-gradient-to-br from-primary/10 via-card to-primary/5 flex flex-col items-center justify-center p-6 shadow-xl"
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                <Heart className="w-8 h-8 text-primary fill-primary mb-4" />
                <p className="text-foreground text-center leading-relaxed font-medium">
                  {promise.message}
                </p>
                <div className="mt-4 flex items-center gap-1">
                  {[...Array(3)].map((_, i) => (
                    <Heart
                      key={i}
                      className="w-3 h-3 text-primary fill-primary animate-pulse"
                      style={{ animationDelay: `${i * 0.2}s` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
