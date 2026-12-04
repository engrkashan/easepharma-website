import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import JsonLd from '../components/JsonLd'
import {
  DEFAULT_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  organizationJsonLd,
  softwareApplicationJsonLd,
} from '../lib/seo'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans-loaded',
  display: 'swap',
})

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Ease Pharma — Cloud Pharmacy POS & Management Software in Pakistan',
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: 'Ease Pharma — Cloud Pharmacy POS & Management Software in Pakistan',
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: 'website',
    locale: 'en_PK',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ease Pharma — Cloud Pharmacy POS & Management Software in Pakistan',
    description: DEFAULT_DESCRIPTION,
  },
  other: {
    'page-type': 'software',
    'site-kind': 'software',
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#1A012C',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-type="software" className={plusJakarta.variable}>
      <body>
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={softwareApplicationJsonLd()} />
        {children}
      </body>
    </html>
  )
}
