import type { Metadata } from 'next'
import { Archivo_Black, IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SiteMotion } from '@/components/motion/SiteMotion'
import './globals.css'

const reading = IBM_Plex_Sans({
  variable: '--font-reading',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

const display = Archivo_Black({
  variable: '--font-display',
  subsets: ['latin'],
  weight: '400',
})

const mono = IBM_Plex_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  title: { default: 'NODO', template: '%s | NODO' },
  description: 'Cursos públicos de programación, redes, calidad de software y robótica, explicados paso a paso.',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" data-scroll-behavior="smooth" className={`${reading.variable} ${display.variable} ${mono.variable}`}>
      <body>
        <a className="skip-link" href="#contenido">Saltar al contenido</a>
        <SiteHeader />
        <SiteMotion>{children}</SiteMotion>
        <SiteFooter />
      </body>
    </html>
  )
}
