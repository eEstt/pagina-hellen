import type { Metadata } from 'next'
import { Dancing_Script, Lora } from 'next/font/google'
import React from 'react' // 1. Añadimos el import de React para que React.ReactNode funcione
import './globals.css'

const dancingScript = Dancing_Script({ 
  subsets: ["latin"],
  variable: '--font-dancing'
});
const lora = Lora({ 
  subsets: ["latin"],
  variable: '--font-lora'
});

export const metadata: Metadata = {
  title: 'Para ti, mi amor',
  // 2. Corregimos el problema de codificación en "pequeña página"
  description: 'Una pequeña página dedicada para la mujer que amo',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    // 3. Cambiamos el idioma de "en" a "es"
    <html lang="es">
      <body className={`${dancingScript.variable} ${lora.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}