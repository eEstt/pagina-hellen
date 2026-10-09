"use client"

import { useState } from "react"
import { Heart, ChevronDown, ChevronUp } from "lucide-react"
import { cn } from "@/lib/utils"

const things = [
  "Tu sonrisa",
  "La forma en que me miras",
  "Tu olor",
  "Tu cuerpo",
  "Tu poca paciencia para mi recocha",
  "Cómo me abrazas",
  "Cómo me besas",
  "Lo graciosa que eres",
  "Tu voz cuando despiertas",
  "Tus ojos",
  "La posición en que te quedas de pie",
  "Tu indesición para escoger que comer",
  "Tus piernas suaves",
  "Lo espontanea que eres",
  "Lo tierna que eres",
  "Tu bondad con los animales",
  "La forma en que me dices -amor-",
  "Tus pestañas",
  "Cómo me haces sentir",
  "Tu sentido del humor",
  "Tus tetas jeje",
  "Tus lunares",
  "Tus buenos dias cada mañana",
  "Me gusta hacerte enojar a veces",
  "La forma en que me hablas",
  "Tu forma de iniciar las anecdotas o cuando me cuentas de tu dia",
  "Tus pies",
  "Como te trabas al hablar",
  "Cómo te emocionas cuando te cumplo algun capricho",
  "Tus cachetes",
  "La cara que pones cuando no te gusta la comida que escogiste",
  "Cuando me das esa comida que no te gusto y te quedas con la mia",
  "Lo cariñosa que eres",
  "La forma en que te enojas cuando no te recibo un beso despues de ponerte brillitos en los labios",
  "Que hablas hasta por los codos",
  "Tu sensibilidad",
  "Como me muerdes los labios (a veces jmm)",
  "Tu cabello",
  "Tu caracter",
  "Tus manos",
  "Cómo haces todo más divertido",
  "Cuando estrujo tu pancita y me dices que no te gusta",
  "Lo trabajadora que eres",
  "Tus labios",
  "Tu culo jejeje",
  "Cuando me envias fotos random de moka, jerry y/o tu",
  "La paz que me das",
  "Cuando me mandas fotos tuya sacando la lengua :P",
  "Cómo completas mi vida",
  "Todo tu ser, simplemente tú mi amor",
]

export function FiftyThings() {
  const [expanded, setExpanded] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  const displayedThings = expanded ? things : things.slice(0, 10)

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {displayedThings.map((thing, index) => (
          <div
            key={index}
            className={cn(
              "group relative p-4 rounded-xl border border-primary/20 bg-card/50 backdrop-blur-sm",
              "transition-all duration-300 ease-out",
              "hover:border-primary/40 hover:bg-card/80 hover:shadow-lg hover:shadow-primary/10",
              "hover:-translate-y-1"
            )}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-serif font-semibold text-sm">
                  {index + 1}
                </span>
              </div>
              <div className="flex-1 pt-2">
                <p className="text-foreground/90 leading-relaxed">{thing}</p>
              </div>
              <Heart
                className={cn(
                  "w-5 h-5 flex-shrink-0 mt-2 transition-all duration-300",
                  hoveredIndex === index
                    ? "text-primary fill-primary scale-110"
                    : "text-primary/40"
                )}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center">
        <button
          onClick={() => setExpanded(!expanded)}
          className={cn(
            "group flex items-center gap-2 px-6 py-3 rounded-full",
            "bg-primary/10 hover:bg-primary/20 text-primary",
            "transition-all duration-300 ease-out",
            "border border-primary/20 hover:border-primary/40"
          )}
        >
          <span className="font-medium">
            {expanded ? "Ver menos" : `Ver las ${things.length - 10} restantes`}
          </span>
          {expanded ? (
            <ChevronUp className="w-5 h-5 transition-transform group-hover:-translate-y-0.5" />
          ) : (
            <ChevronDown className="w-5 h-5 transition-transform group-hover:translate-y-0.5" />
          )}
        </button>
      </div>
    </div>
  )
}
