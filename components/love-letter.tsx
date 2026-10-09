"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Heart } from "lucide-react"

export function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="flex flex-col items-center gap-8">
      <div
        className={`relative cursor-pointer transition-all duration-700 ${
          isOpen ? "scale-100" : "hover:scale-105"
        }`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {/* Sobre cerrado */}
        <div
          className={`relative transition-all duration-700 ${
            isOpen ? "opacity-0 scale-90 pointer-events-none absolute" : "opacity-100"
          }`}
        >
          <div className="w-72 h-48 bg-gradient-to-br from-primary to-accent rounded-lg shadow-xl flex items-center justify-center">
            <div className="text-center">
              <Heart className="w-12 h-12 text-primary-foreground mx-auto mb-2 animate-pulse" />
              <p className="text-primary-foreground font-serif text-lg">
                Toca para abrir
              </p>
            </div>
          </div>
          {/* Solapa del sobre */}
          <div className="absolute -top-8 left-0 right-0 h-16 bg-gradient-to-b from-primary/80 to-primary rounded-t-lg transform origin-bottom" 
               style={{ clipPath: "polygon(0 100%, 50% 30%, 100% 100%)" }} />
        </div>

        {/* Carta abierta */}
        <Card
          className={`p-8 max-w-md transition-all duration-700 ${
            isOpen
              ? "opacity-100 scale-100 translate-y-0"
              : "opacity-0 scale-90 translate-y-8 pointer-events-none absolute"
          }`}
        >
          <div className="text-center mb-6">
            <Heart className="w-8 h-8 text-primary mx-auto fill-primary" />
          </div>
          
          <div className="space-y-4 text-foreground">

            <p className="font-serif text-2xl text-primary text-center">
              Hellen Dahianna Arenas Oviedo
            </p>

            <p className="font-serif text-2xl text-primary text-center">
              -Mi princesa hermosa-
            </p>
            
            <p className="leading-relaxed text-muted-foreground">
              Quería dedicarte este pequeño espacio para recordarte lo importante 
              que eres para mí. Cada día a tu lado es una bendición que agradezco 
              desde lo más profundo de mi corazón.
            </p>
            
            <p className="leading-relaxed text-muted-foreground">
              Tu bella sonrisa ilumina mis días más oscuros, tu voz y tus carcajadas son la canción más 
              linda que mis oídos pueden escuchar, y tu amor es el regalo más 
              preciado que la vida me ha dado.
            </p>
            
            <p className="leading-relaxed text-muted-foreground">
              Prometo amarte, cuidarte y hacerte feliz cada día de mi vida tal como lo desee el dia que te volvi a ver.
              Porque tú mereces todo el amor del mundo, y yo quiero ser quien 
              te lo dé.
            </p>

            <p className="leading-relaxed text-muted-foreground">
              Por cierto, se que no te gusta mucho que te llamen por tu segundo nombre, 
              pero ambos nombres tuyos se complementan tan bien, que como tu,
              me parecen perfectos.
            </p>
            
            <p className="font-serif text-xl text-primary text-right mt-6">
              Con todo mi amor,
              <br />
              <span className="text-2xl">Esteban</span>
            </p>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Toca para cerrar
          </p>
        </Card>
      </div>
    </div>
  )
}
