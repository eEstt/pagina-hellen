"use client"

/*Componentes personalizados*/
import { FloatingHearts } from "@/components/floating-hearts" /**Corazones flotantes */
import { LoveMessages } from "@/components/love-messages" /**Tarjeta con mensaje */
import { HeartButton } from "@/components/heart-button" /**Boton corazon */
//import { LoveTimeline } from "@/components/love-timeline" /**Linea de tiempo */
import { FiftyThings } from "@/components/fifty-things" /**50 cosas que me gustan */
import { LoveLetter } from "@/components/love-letter" /**Carta interactiva */
import { TimeTogether } from "@/components/time-together" /**Contador de tiempo juntos */
import { SpotifyPlaylist } from "@/components/spotify-playlist" /**Playlist de Spotify */
import { PromisesCards } from "@/components/promises-cards" /**Tarjetas de promesas */
import { PhotoGallery } from "@/components/photo-gallery" /**Galeria de fotos */
import { Heart, Sparkles, Camera, Clock, Music, Star } from "lucide-react" /**Iconos */
import GaticosCaminando from "@/components/gaticos-caminando";

/**Definicion de la pagina principal */
export default function LovePage() {
  return (
    <main className="min-h-screen relative overflow-x-hidden">
      <FloatingHearts />

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />
        
        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Sparkles className="w-6 h-6 text-primary animate-pulse" />
            <span className="text-sm uppercase tracking-widest text-muted-foreground">
              Una pagina dedicada a Hellen, la mujer de mi vida y mi corazon
            </span>
            <Sparkles className="w-6 h-6 text-primary animate-pulse" />
          </div>

          <h1 className="text-5xl md:text-7xl font-serif text-primary mb-6 leading-tight">
            Para ti, mi mujer
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed mb-8">
            Porque las palabras jamas serán suficientes para expresar 
            todo lo que siento por ti
          </p>

          <div className="flex items-center justify-center gap-2 text-primary/60">
            <Heart className="w-4 h-4 fill-current" />
            <Heart className="w-5 h-5 fill-current" />
            <Heart className="w-6 h-6 fill-current" />
            <Heart className="w-5 h-5 fill-current" />
            <Heart className="w-4 h-4 fill-current" />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary/30 rounded-full flex items-start justify-center p-1">
            <div className="w-1.5 h-2.5 bg-primary rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* Time Together Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-secondary/30 to-transparent">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Clock className="w-8 h-8 text-primary" />
              <h2 className="text-3xl md:text-4xl font-serif text-foreground">
                Tiempo juntos
              </h2>
              <Clock className="w-8 h-8 text-primary" />
            </div>
          </div>
          <TimeTogether />
        </div>
      </section>

      {/* Love Letter Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-secondary/30 to-transparent">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
            Una carta más para ti
          </h2>
          <p className="text-muted-foreground">
            Abre el sobre
          </p>
        </div>
        <LoveLetter />
      </section>

      {/* Heart Button Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
            Mi corazón late por ti
          </h2>
          <p className="text-muted-foreground">
            Cada latido es un te amo que no puedo contener
          </p>
        </div>
        <HeartButton />
      </section>

      {/* Love Messages Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-secondary/30 to-transparent">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
              Mi amor tu eres:
            </h2>
          </div>
          <LoveMessages />
        </div>
      </section>

          {/* 
      Timeline Section 
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
              Nuestra historia de amor
            </h2>
          </div>
          <LoveTimeline />
        </div>
      </section>
    */}

      {/* 50 Things Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent via-secondary/30 to-transparent">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Heart className="w-6 h-6 text-primary fill-primary" />
              <h2 className="text-3xl md:text-4xl font-serif text-foreground">
                50 cosas que me gustan de ti
              </h2>
              <Heart className="w-6 h-6 text-primary fill-primary" />
            </div>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Cada detalle tuyo es un motivo más para amarte
            </p>
          </div>
          <FiftyThings />
        </div>
      </section>

      {/* Promises Section */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Star className="w-8 h-8 text-primary fill-primary" />
              <h2 className="text-3xl md:text-4xl font-serif text-foreground">
                Mis promesas para ti
              </h2>
              <Star className="w-8 h-8 text-primary fill-primary" />
            </div>
          </div>
          <PromisesCards />
        </div>
      </section>

      {/* 
  Spotify Playlist Section
  <section className="py-20 px-4 bg-gradient-to-b from-transparent via-secondary/30 to-transparent">
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-12">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Music className="w-8 h-8 text-primary" />
          <h2 className="text-3xl md:text-4xl font-serif text-foreground">
            Nuestra música
          </h2>
          <Music className="w-8 h-8 text-primary" />
        </div>
      </div>
      <SpotifyPlaylist />
    </div>
  </section>
*/}

      {/* Photo Gallery Section */}
      <section className="py-20 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Camera className="w-8 h-8 text-primary" />
              <h2 className="text-3xl md:text-4xl font-serif text-foreground">
                Album
              </h2>
              <Camera className="w-8 h-8 text-primary" />
            </div>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Cada foto guarda un recuerdo muy preciado para mi o simplemente eres tu. (se ira actualizando :D)
            </p>
          </div>
          <PhotoGallery />
        </div>
      </section>

      {/* Final Section */}
      <section className="py-20 px-4 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/10 to-transparent pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <Heart className="w-16 h-16 text-primary mx-auto mb-6 fill-primary animate-pulse" />
          
          <h2 className="text-4xl md:text-5xl font-serif text-primary mb-6">
            Te amo
          </h2>
          
          <p className="text-xl text-muted-foreground leading-relaxed mb-8">
            Hoy, mañana y siempre. Mi amor por ti no tendra límites ni condiciones.
            Gracias por existir y por elegirme cada día.
          </p>
          
          <div className="flex items-center justify-center gap-4">
            {[...Array(7)].map((_, i) => (
              <Heart
                key={i}
                className="text-primary fill-primary animate-pulse"
                style={{
                  width: 12 + Math.abs(3 - i) * 4,
                  height: 12 + Math.abs(3 - i) * 4,
                  animationDelay: `${i * 0.1}s`,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Componente de los gaticos caminando */}
      <GaticosCaminando />

      {/* Footer */}
    </main>
  )
}