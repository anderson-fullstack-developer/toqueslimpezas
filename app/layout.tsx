import type { Metadata, Viewport } from 'next'
import './globals.css'
import { business } from '@/lib/business'

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  alternates: { canonical: '/' },
  title: 'Toque de Limpezas | Serviços de Limpeza Profissional',
  description: 'Conheça os serviços da Toque de Limpezas: limpeza doméstica, escritórios, pós-obra, condomínios e alojamentos locais. Peça o seu orçamento gratuito.',
  applicationName: 'Toque de Limpezas',
  openGraph: {
    type: 'website',
    locale: 'pt_PT',
    title: 'Toque de Limpezas | Serviços de Limpeza Profissional',
    description: 'Transformamos espaços em excelência. Peça o seu orçamento gratuito e sem compromisso.',
    siteName: 'Toque de Limpezas',
    images: [{ url: '/images/og-toque-de-limpezas.jpg', width: 1200, height: 630, alt: 'Toque de Limpezas — Transformamos espaços em excelência' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/images/og-toque-de-limpezas.jpg'],
    title: 'Toque de Limpezas | Serviços de Limpeza Profissional',
    description: 'Transformamos espaços em excelência. Peça o seu orçamento gratuito e sem compromisso.',
  },
  robots: business.demo ? { index: false, follow: false } : { index: true, follow: true },
  icons: { icon: [{ url: '/icon-light-32x32.png', sizes: '32x32', type: 'image/png' }, { url: '/icon-512.png', sizes: '512x512', type: 'image/png' }], apple: '/apple-icon.png' },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#FAF8F4',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-PT"><body>{children}</body></html>
}
