import type { Metadata, Viewport } from 'next'
import { Oswald, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const oswald = Oswald({ 
  subsets: ["latin"],
  variable: '--font-oswald',
  weight: ['400', '500', '600', '700']
});

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
});

export const metadata: Metadata = {
  title: 'Landing Express | FitpowerCol - Páginas de aterrizaje rápidas y efectivas',
  description: 'Crea tu landing page profesional desde $49.900 COP. Diseño atractivo, formularios que convierten, integración con WhatsApp y dominios personalizados. +100 clientes satisfechos.',
  keywords: ['landing page', 'páginas web', 'Colombia', 'emprendedores', 'WhatsApp', 'dominios'],
  authors: [{ name: 'FitpowerCol' }],
  generator: 'v0.app',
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
  openGraph: {
    title: 'Landing Express | Páginas de aterrizaje rápidas y efectivas',
    description: 'Crea tu landing page profesional desde $49.900 COP. Diseño atractivo, formularios que convierten.',
    locale: 'es_CO',
    type: 'website',
  },
}

export const viewport: Viewport = {
  themeColor: '#0D0D0D',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${oswald.variable} ${inter.variable} font-sans antialiased bg-background text-foreground`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
