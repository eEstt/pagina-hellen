"use client"

import { useState } from "react"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

interface HeartBurst {
  id: number
  x: number
  y: number
}

export function HeartButton() {
  const [hearts, setHearts] = useState<HeartBurst[]>([])
  const [clickCount, setClickCount] = useState(0)

  const handleClick = () => {
    setClickCount((prev) => prev + 1)

    const newHearts: HeartBurst[] = Array.from({ length: 8 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 200 - 100,
      y: Math.random() * 200 - 100,
    }))

    setHearts((prev) => [...prev, ...newHearts])

    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => !newHearts.find((nh) => nh.id === h.id)))
    }, 1000)
  }

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative">
        <Button
          onClick={handleClick}
          size="lg"
          className="relative w-24 h-24 rounded-full bg-primary hover:bg-primary/90 transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg hover:shadow-xl"
        >
          <Heart className="w-10 h-10 fill-primary-foreground text-primary-foreground animate-pulse" />
        </Button>

        {hearts.map((heart) => (
          <div
            key={heart.id}
            className="absolute top-1/2 left-1/2 pointer-events-none animate-burst"
            style={
              {
                "--x": `${heart.x}px`,
                "--y": `${heart.y}px`,
              } as React.CSSProperties
            }
          >
            <Heart className="w-6 h-6 fill-primary text-primary" />
          </div>
        ))}

        <style jsx>{`
          @keyframes burst {
            0% {
              transform: translate(-50%, -50%) scale(0);
              opacity: 1;
            }
            100% {
              transform: translate(calc(-50% + var(--x)), calc(-50% + var(--y))) scale(1);
              opacity: 0;
            }
          }
          .animate-burst {
            animation: burst 1s ease-out forwards;
          }
        `}</style>
      </div>

      <p className="text-muted-foreground text-center">
        {clickCount === 0 && "Haz clic en el corazón"}
        {clickCount > 0 && clickCount < 5 && `${clickCount} latido${clickCount > 1 ? "s" : ""} de amor`}
        {clickCount >= 5 && clickCount < 20 && "Mi corazón late por ti"}
        {clickCount >= 20 && clickCount < 50 && "Te amo infinitamente"}
        {clickCount >= 50 && "Por siempre y para siempre"}
      </p>
    </div>
  )
}
