export const SITE_URL = 'https://easepharma.store'
export const SITE_NAME = 'Ease Pharma'
export const COMPANY_NAME = 'EaseZen Solutions'
export const DEFAULT_DESCRIPTION =
  'Cloud pharmacy POS and medical store management software built for Pakistan. 8-second barcode & loose-tablet billing, automatic FEFO expiry control, Patient Udhaar Khata, Zento AI, offline sync, and built-in FBR Tier-1 e-invoicing — with free data migration.'

export function buildMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path = '/',
  type = 'website',
  keywords = [],
}) {
  const url = `${SITE_URL}${path === '/' ? '' : path}`
  return {
    title,
    description,
    keywords: [
      'pharmacy POS Pakistan',
      'cloud pharmacy software',
      'FBR Tier-1 pharmacy POS',
      'FEFO expiry management',
      'legacy pharmacy POS upgrade',
      'DRAP compliance software',
      'patient khata software',
      ...keywords,
    ],
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — Cloud Pharmacy POS for Pakistan`,
      description,
      url,
      siteName: SITE_NAME,
      type,
      locale: 'en_PK',
    },
    twitter: {
      card: 'summary_large_image',
      title: title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} — Cloud Pharmacy POS for Pakistan`,
      description,
    },
  }
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    parentOrganization: {
      '@type': 'Organization',
      name: COMPANY_NAME,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Islamabad',
      addressCountry: 'PK',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: 'hello@easepharma.store',
      areaServed: 'PK',
      availableLanguage: ['English', 'Urdu'],
    },
  }
}

export function softwareApplicationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: SITE_NAME,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Windows, Android, Web',
    url: SITE_URL,
    description: DEFAULT_DESCRIPTION,
    offers: {
      '@type': 'Offer',
      price: '4500',
      priceCurrency: 'PKR',
    },
    featureList: [
      'Keyboard-first barcode POS',
      'FEFO batch and expiry management',
      'FBR Tier-1 e-invoicing with USIN and QR',
      'DRAP recall and controlled-drug register',
      'Patient Khata with credit limits',
      'Zento AI pharmacy copilot',
      'Offline-first billing sync',
    ],
  }
}

export function breadcrumbJsonLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

export function faqJsonLd(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  }
}

export function blogPostingJsonLd(post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt || post.publishedAt,
    author: {
      '@type': 'Organization',
      name: SITE_NAME,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/blog/${post.slug}`,
    },
  }
}
