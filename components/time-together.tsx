"use client"

import { useState, useEffect, useRef } from "react"
import { Heart, Pause, Play } from "lucide-react"
import { Button } from "@/components/ui/button"

interface TimeUnit {
  value: number
  label: string
}

// ============================================
// CONFIGURACIÓN DEL CONTADOR - EDITAR AQUÍ
// ============================================

// Opción 1: Usar fecha de inicio (el contador calculará automáticamente)
// Formato: "YYYY-MM-DDTHH:MM:SS"
const START_DATE = "2026-01-25T00:00:00"

// Opción 2: Establecer tiempo manualmente (se suma al tiempo calculado desde START_DATE)
const MANUAL_TIME_OFFSET = {
  years: 0,    // Años adicionales
  months: 0,   // Meses adicionales
  days: 0,     // Días adicionales
  hours: 0,    // Horas adicionales
  minutes: 0,  // Minutos adicionales
  seconds: 0,  // Segundos adicionales
}

// PAUSA GLOBAL: Cambia a true para pausar todo el contador
// El tiempo se congela pero NO se reinicia
const IS_PAUSED_GLOBAL = false

// ============================================

export function TimeTogether() {
  const [time, setTime] = useState({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  })

  const [isPaused, setIsPaused] = useState(IS_PAUSED_GLOBAL)
  const pausedTimeRef = useRef<typeof time | null>(null)

  useEffect(() => {
    // Si está pausado globalmente desde config, guardar el tiempo inicial
    if (IS_PAUSED_GLOBAL && !pausedTimeRef.current) {
      const startDate = new Date(START_DATE)
      const now = new Date()
      const diff = now.getTime() - startDate.getTime()
      
      const totalSeconds = Math.floor(diff / 1000) + 
        MANUAL_TIME_OFFSET.seconds +
        MANUAL_TIME_OFFSET.minutes * 60 +
        MANUAL_TIME_OFFSET.hours * 3600 +
        MANUAL_TIME_OFFSET.days * 86400 +
        MANUAL_TIME_OFFSET.months * 2629746 +
        MANUAL_TIME_OFFSET.years * 31556952

      const years = Math.floor(totalSeconds / 31556952)
      const months = Math.floor((totalSeconds % 31556952) / 2629746)
      const days = Math.floor((totalSeconds % 2629746) / 86400)
      const hours = Math.floor((totalSeconds % 86400) / 3600)
      const minutes = Math.floor((totalSeconds % 3600) / 60)
      const seconds = totalSeconds % 60

      pausedTimeRef.current = { years, months, days, hours, minutes, seconds }
      setTime(pausedTimeRef.current)
    }
  }, [])

  useEffect(() => {
    if (isPaused) {
      // Guardar el tiempo actual cuando se pausa
      if (!pausedTimeRef.current) {
        pausedTimeRef.current = time
      }
      return
    }

    const calculateTime = () => {
      const startDate = new Date(START_DATE)
      const now = new Date()
      const diff = now.getTime() - startDate.getTime()

      // Convertir a segundos totales y añadir offset manual
      const totalSeconds = Math.floor(diff / 1000) + 
        MANUAL_TIME_OFFSET.seconds +
        MANUAL_TIME_OFFSET.minutes * 60 +
        MANUAL_TIME_OFFSET.hours * 3600 +
        MANUAL_TIME_OFFSET.days * 86400 +
        MANUAL_TIME_OFFSET.months * 2629746 +
        MANUAL_TIME_OFFSET.years * 31556952

      const years = Math.floor(totalSeconds / 31556952)
      const months = Math.floor((totalSeconds % 31556952) / 2629746)
      const days = Math.floor((totalSeconds % 2629746) / 86400)
      const hours = Math.floor((totalSeconds % 86400) / 3600)
      const minutes = Math.floor((totalSeconds % 3600) / 60)
      const seconds = totalSeconds % 60

      setTime({ years, months, days, hours, minutes, seconds })
    }

    calculateTime()
    const interval = setInterval(calculateTime, 1000)
    return () => clearInterval(interval)
  }, [isPaused])

  const togglePause = () => {
    if (!isPaused) {
      // Al pausar, guardar el tiempo actual
      pausedTimeRef.current = time
    } else {
      // Al reanudar, limpiar el tiempo guardado para que calcule de nuevo
      pausedTimeRef.current = null
    }
    setIsPaused(!isPaused)
  }

  const timeUnits: TimeUnit[] = [
    { value: time.years, label: "Años" },
    { value: time.months, label: "Meses" },
    { value: time.days, label: "Días" },
    { value: time.hours, label: "Horas" },
    { value: time.minutes, label: "Minutos" },
    { value: time.seconds, label: "Segundos" },
  ]

  return (
    <div className="flex flex-col items-center gap-8">
      {/* Main counter display */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-4 w-full max-w-4xl">
        {timeUnits.map((unit) => (
          <div
            key={unit.label}
            className={`flex flex-col items-center p-4 rounded-2xl border transition-all duration-300 ${
              !isPaused
                ? "bg-card border-primary/20 shadow-lg"
                : "bg-muted/50 border-muted"
            }`}
          >
            <span
              className={`text-3xl md:text-5xl font-bold tabular-nums ${
                !isPaused ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {unit.value.toString().padStart(2, "0")}
            </span>
            <span className="text-xs md:text-sm text-muted-foreground mt-1">
              {unit.label}
            </span>
          </div>
        ))}
      </div>

      {/* Pause control */}
      <div className="flex flex-col items-center gap-4">
        <p className="text-sm text-muted-foreground">
          {isPaused ? "Contador pausado" : "Contador activo"}
        </p>
        <Button
          variant={isPaused ? "default" : "outline"}
          size="lg"
          onClick={togglePause}
          className="gap-2"
        >
          {isPaused ? (
            <>
              <Play className="w-5 h-5" />
              Reanudar contador
            </>
          ) : (
            <>
              <Pause className="w-5 h-5" />
              Pausar contador
            </>
          )}
        </Button>
        {isPaused && (
          <p className="text-xs text-muted-foreground text-center max-w-xs">
            ¿Por qué lo pausaste?
          </p>
        )}
      </div>

      {/* Decorative hearts */}
      <div className="flex items-center gap-2 mt-4">
        {[...Array(5)].map((_, i) => (
          <Heart
            key={i}
            className={`text-primary fill-primary ${!isPaused ? "animate-pulse" : ""}`}
            style={{
              width: 8 + Math.abs(2 - i) * 4,
              height: 8 + Math.abs(2 - i) * 4,
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
