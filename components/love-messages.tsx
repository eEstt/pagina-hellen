"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import {
  Heart,
  Sparkles,
  Star,
  MoonStar,
  Feather,
  Lightbulb,
  Clover,
  Home,
  Compass,
  Infinity,
} from "lucide-react";

const messages = [
  {
    title: "Mi todo",
    text: "Cada momento a tu lado es un regalo. Me haces sentir vivo, y eso es algo que atesoro cada dia.",
    icon: Heart,
  },
  {
    title: "Mi luz",
    text: "Iluminas mi vida con tu hermosa sonrisa y haces que cada día sea especial. Por eso, estar lejos de ti es un suplicio que deseo terminar lo más pronto posible.",
    icon: Sparkles,
  },
  {
    title: "Mi estrella",
    text: "Entre millones de estrellas, fuiste una fugaz que volvió a cruzarse en mi camino. Y ni en esta vida ni en ninguna otra te dejaría pasar de nuevo. Ahora puedo presumir que me tocó la estrella más brillante de todas.",
    icon: Star,
  },
  {
    title: "Mi sueño",
    text: "Soñaba con alguien como tú, y la vida me dio algo mucho mejor: a ti.",
    icon: MoonStar,
  },
  {
    title: "Mi suerte",
    text: "A veces pienso en todas las coincidencias que tuvieron que pasar para poder reencontrarnos, y no puedo evitar sentirme el hombre más afortunado del mundo.",
    icon: Clover,
  },
  {
    title: "",
    text: "No sé qué traerá el futuro, pero sí sé algo: mientras estés tú en él, cualquier camino valdrá la pena.",
    icon: Infinity,
  },
];

export function LoveMessages() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {messages.map((message, index) => {
        const Icon = message.icon;
        const isActive = activeIndex === index;

        return (
          <Card
            key={index}
            className={`relative p-6 cursor-pointer transition-all duration-500 overflow-hidden group ${
              isActive
                ? "scale-105 shadow-2xl border-primary bg-primary/5"
                : "hover:scale-102 hover:shadow-lg border-border/50"
            }`}
            onClick={() => setActiveIndex(isActive ? null : index)}
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 transition-opacity duration-500 ${
                isActive ? "opacity-100" : "opacity-0 group-hover:opacity-50"
              }`}
            />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className={`p-3 rounded-full transition-all duration-500 ${
                    isActive
                      ? "bg-primary text-primary-foreground scale-110"
                      : "bg-secondary text-secondary-foreground group-hover:bg-primary/20"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3
                  className={`text-xl font-serif transition-colors duration-300 ${
                    isActive ? "text-primary" : "text-foreground"
                  }`}
                >
                  {message.title}
                </h3>
              </div>
              <p
                className={`text-muted-foreground leading-relaxed transition-all duration-500 ${
                  isActive ? "opacity-100 translate-y-0" : "opacity-80"
                }`}
              >
                {message.text}
              </p>
            </div>
            {isActive && (
              <div className="absolute -bottom-2 -right-2 opacity-20">
                <Icon className="w-24 h-24 text-primary" />
              </div>
            )}
          </Card>
        );
      })}
    </div>
  );
}
