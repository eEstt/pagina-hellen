"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Heart, X, Sparkles } from "lucide-react"
import Image from "next/image"

interface Photo {
  id: number
  src: string
  caption: string
  featured?: boolean
}

/**
 * INSTRUCCIONES PARA AGREGAR FOTOS:
 * 
 * 1. Coloca tus imagenes en la carpeta: public/gallery/
 *    Ejemplo: public/gallery/foto1.jpg, public/gallery/nuestra-cita.png
 * 
 * 2. Agrega cada foto al array PHOTOS abajo con:
 *    - id: numero unico
 *    - src: "/gallery/nombre-de-tu-imagen.jpg"
 *    - caption: descripcion romantica de la foto
 *    - featured: true (opcional) para fotos especiales que se muestran mas grandes
 */
const PHOTOS: Photo[] = [
  {
    id: 1,
    src: "/gallery/PRIMERANOCHE.jpg",
    caption: "Nuestra primera noche juntos",
    featured: true,
  },
  {
    id: 2,
    src: "/gallery/HERMOSA.jpg",
    caption: "Simplemente foto por hermosa",
    featured: true,
  },
  {
    id: 4,
    src: "/gallery/JEANDESABROCHADO.jpg",
    caption: "Comes, quedas llena y te desabrochas el jean",
    featured: true,
  },
  {
    id: 5,
    src: "/gallery/OSO.jpg",
    caption: "La noche que te regale el oso que tanto querias",
    featured: true,
  },
  {
    id: 6,
    src: "/gallery/TRABA.jpg",
    caption: "La traba que ese dia te pegaste no fue normal",
    //featured: true,
  },
  {
    id: 7,
    src: "/gallery/CABELLO.jpg",
    caption: "Cuando me mostraste lo lindo que estaba tu cabello",
    //featured: true,
  },
  {
    id: 8,
    src: "/gallery/LENGUA.jpg",
    caption: "*LENGUITA*",
    //featured: true,
  },
  {
    id: 9,
    src: "/gallery/OJOCHUECO.jpg",
    caption: "Cuando tu ojo por alguna razon dejo de funcionar",
    featured: true,
  },
  {
    id: 10,
    src: "/gallery/MIRADITA.jpg",
    caption: "Esa miradita",
    //featured: true,
  },
  {
    id: 11,
    src: "/gallery/LENGUAX2.jpg",
    caption: "*LENGUITA OTRA VEZ*",
    //featured: true,
  },
  {
    id: 12,
    src: "/gallery/HYJ_TODOS.jpg",
    caption: ":D",
    featured: true,
  },
  {
    id: 13,
    src: "/gallery/GATICOS.jpg",
    caption: "Nuestros hijos",
    featured: true,
  },
  {
    id: 14,
    src: "/gallery/HYJ_BN.jpg",
    caption: "TU Y YO",
    featured: true,
  },
  {
    id: 15,
    src: "/gallery/GAFITAS.jpg",
    caption: "FOTON",
    //featured: true,
  },
  {
    id: 16,
    src: "/gallery/CONCENTRACION.jpg",
    caption: "Tu cara de concentración",
    //featured: true,
  },
  {
    id: 17,
    src: "/gallery/HYJ_FELIZ.jpg",
    caption: "Mas dormido que pa donde",
    //featured: true,
  },
  {
    id: 18,
    src: "/gallery/HYJ.jpg",
    caption: "",
    featured: true,
  },
  {
    id: 19,
    src: "/gallery/HYJ_MASCARAS.jpg",
    caption: "",
    featured: true,
  },
  // Ejemplo de como agregar fotos:
  // {
  //   id: 1,
  //   src: "/gallery/xyz.jpg",
  //   caption: "Recuerdo de",
  //   featured: true,
  // },
  // {
  //   id: 2,
  //   src: "/gallery/xyz.jpg",
  //   caption: "Recuerdo de",
  // },
]

export function PhotoGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null)

  if (PHOTOS.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
          <Heart className="w-10 h-10 text-primary" />
        </div>
        <p className="text-muted-foreground text-lg">
          Proximamente: Nuestros mejores momentos juntos
        </p>
      </div>
    )
  }

  const featuredPhotos = PHOTOS.filter((p) => p.featured)
  const regularPhotos = PHOTOS.filter((p) => !p.featured)

  return (
    <div className="w-full">
      {/* Featured Photos - Larger display */}
      {featuredPhotos.length > 0 && (
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredPhotos.map((photo) => (
              <Card
                key={photo.id}
                onClick={() => setSelectedPhoto(photo)}
                className="group relative overflow-hidden aspect-[4/3] bg-card cursor-pointer border-2 border-primary/20 hover:border-primary/50 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Sparkle badge for featured */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-medium shadow-md">
                  <Sparkles className="w-3.5 h-3.5" />
                  
                </div>

                {/* Caption overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="text-white text-lg font-medium flex items-center gap-2">
                      <Heart className="w-5 h-5 text-primary fill-primary flex-shrink-0" />
                      <span className="line-clamp-2">{photo.caption}</span>
                    </p>
                  </div>
                </div>

                {/* Corner heart decoration */}
                <div className="absolute top-3 right-3 opacity-80">
                  <Heart className="w-6 h-6 text-primary fill-primary drop-shadow-lg" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Regular Photos Grid */}
      {regularPhotos.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {regularPhotos.map((photo, index) => (
            <Card
              key={photo.id}
              onClick={() => setSelectedPhoto(photo)}
              className={`group relative overflow-hidden bg-card cursor-pointer border border-border/50 hover:border-primary/40 transition-all duration-300 hover:shadow-lg ${
                index % 5 === 0 ? "aspect-[3/4]" : "aspect-square"
              }`}
            >
              <Image
                src={photo.src}
                alt={photo.caption}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />

              {/* Subtle gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Caption on hover */}
              <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-sm font-medium flex items-center gap-1.5">
                  <Heart className="w-4 h-4 text-primary fill-primary flex-shrink-0" />
                  <span className="line-clamp-2">{photo.caption}</span>
                </p>
              </div>

              {/* Small heart indicator */}
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Heart className="w-5 h-5 text-primary fill-primary drop-shadow-md" />
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <button
            onClick={() => setSelectedPhoto(null)}
            className="absolute top-4 right-4 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors z-10"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          <div
            className="relative max-w-5xl max-h-[90vh] w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-[75vh]">
              <Image
                src={selectedPhoto.src}
                alt={selectedPhoto.caption}
                fill
                className="object-contain"
                priority
              />
            </div>

            <div className="mt-6 text-center max-w-2xl">
              <p className="text-white text-xl font-medium flex items-center justify-center gap-3">
                <Heart className="w-5 h-5 text-primary fill-primary animate-pulse" />
                <span>{selectedPhoto.caption}</span>
                <Heart className="w-5 h-5 text-primary fill-primary animate-pulse" />
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
