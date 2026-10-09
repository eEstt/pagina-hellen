"use client"

import { useState } from "react"
import { Music, Play, ExternalLink, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Song {
  id: string
  title: string
  artist: string
  album: string
  // ============================================
  // 1. Abrir Spotify y busca la canción
  // 2. Click derecho en la canción > "Compartir" > "Copiar enlace de la canción"
  // 3. Pegar el enlace aquí en spotifyUrl
  // El formato debe ser: https://open.spotify.com/track/XXXXXXXXXXXXXX
  // ============================================
  spotifyUrl: string
  reason?: string
}

// ============================================
// EDITA TUS CANCIONES AQUÍ
// Para añadir una canción nueva, copia el formato de abajo
// ============================================
const songs: Song[] = [
  {
    id: "1",
    title: "Blanquita",
    artist: "Kris R",
    album: "Blanquita",
    spotifyUrl: "https://open.spotify.com/intl-es/track/7MOeU5nxbbgD90VFdpBFmH",
    reason: "Dedicada para ti",
  },
  {
    id: "2",
    title: "Vermilion Pt. 2",
    artist: "Slipknot",
    album: "Vol. 3: (The Subliminal Verses)",
    spotifyUrl: "https://open.spotify.com/track/0hPMAcXe3bWjGesyoeOzKV",
    reason: "La versión acústica perfecta para pensar en ti",
  },
  {
    id: "3",
    title: "Dead Memories",
    artist: "Slipknot",
    album: "All Hope Is Gone",
    spotifyUrl: "https://open.spotify.com/track/1HI8IAN6kYNEcSlqcaTLcc",
    reason: "Cada momento contigo es un recuerdo que atesoro",
  },
  {
    id: "4",
    title: "Till We Die",
    artist: "Slipknot",
    album: ".5: The Gray Chapter",
    spotifyUrl: "https://open.spotify.com/track/0J45sLpN0FGsNwAOR9HPrN",
    reason: "Juntos hasta el final, como dice la canción",
  },
  // Para añadir más canciones, copia este formato:
  // {
  //   id: "5",
  //   title: "Nombre de la canción",
  //   artist: "Nombre del artista",
  //   album: "Nombre del álbum",
  //   spotifyUrl: "https://open.spotify.com/track/TU_ID_AQUI",
  //   reason: "Por qué es especial esta canción",
  // },
]

export function SpotifyPlaylist() {
  const [hoveredSong, setHoveredSong] = useState<string | null>(null)
  const [likedSongs, setLikedSongs] = useState<Set<string>>(new Set())

  const toggleLike = (id: string) => {
    setLikedSongs((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  const openInSpotify = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer")
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Playlist header */}
      <div className="flex items-center gap-4 p-6 bg-gradient-to-r from-primary/10 to-secondary/30 rounded-2xl border border-primary/20">
        <div className="w-20 h-20 rounded-xl bg-primary/20 flex items-center justify-center">
          <Music className="w-10 h-10 text-primary" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-foreground">H + J</h3>
          <p className="text-muted-foreground text-sm">
            Algunas de tus canciones favoritas y otras que te dedico
          </p>
        </div>
      </div>

      {/* Songs list */}
      <div className="flex flex-col gap-2">
        {songs.map((song, index) => (
          <div
            key={song.id}
            className="group flex items-center gap-4 p-4 rounded-xl bg-card border border-transparent hover:border-primary/20 hover:bg-secondary/30 transition-all duration-300 cursor-pointer"
            onMouseEnter={() => setHoveredSong(song.id)}
            onMouseLeave={() => setHoveredSong(null)}
            onClick={() => openInSpotify(song.spotifyUrl)}
          >
            {/* Track number / Play button */}
            <div className="w-8 h-8 flex items-center justify-center text-muted-foreground">
              {hoveredSong === song.id ? (
                <Play className="w-5 h-5 text-primary fill-primary" />
              ) : (
                <span className="text-sm">{index + 1}</span>
              )}
            </div>

            {/* Album cover */}
            <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-muted flex-shrink-0">
              <div className="w-full h-full bg-gradient-to-br from-primary/30 to-secondary/50 flex items-center justify-center">
                <Music className="w-6 h-6 text-primary/60" />
              </div>
            </div>

            {/* Song info */}
            <div className="flex-1 min-w-0">
              <p className="font-medium text-foreground truncate">{song.title}</p>
              <p className="text-sm text-muted-foreground truncate">{song.artist}</p>
              {song.reason && hoveredSong === song.id && (
                <p className="text-xs text-primary mt-1 animate-in fade-in slide-in-from-bottom-2">
                  {song.reason}
                </p>
              )}
            </div>

            {/* Album name (hidden on mobile) */}
            <p className="hidden md:block text-sm text-muted-foreground w-40 truncate">
              {song.album}
            </p>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={(e) => {
                  e.stopPropagation()
                  toggleLike(song.id)
                }}
              >
                <Heart
                  className={`w-4 h-4 transition-all ${
                    likedSongs.has(song.id)
                      ? "fill-primary text-primary"
                      : "text-muted-foreground"
                  }`}
                />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={(e) => {
                  e.stopPropagation()
                  openInSpotify(song.spotifyUrl)
                }}
              >
                <ExternalLink className="w-4 h-4 text-muted-foreground hover:text-primary" />
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Spotify embed hint */}
      <div className="text-center p-4 bg-secondary/30 rounded-xl">
        <p className="text-sm text-muted-foreground">
          Para escuchar la canción haz clic en cualquiera o en el icono de enlace para escuchar en Spotify
        </p>
      </div>
    </div>
  )
}
