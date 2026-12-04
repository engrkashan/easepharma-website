import Link from 'next/link'
import { notFound } from 'next/navigation'
import Nav from '../../../components/Nav'
import Closing from '../../../components/Closing'
import JsonLd from '../../../components/JsonLd'
import { getCityBySlug, pakistanCities } from '../../../data/cities'
import { SITE_NAME, SITE_URL, breadcrumbJsonLd, buildMetadata, faqJsonLd } from '../../../lib/seo'

export function generateStaticParams() {
  return pakistanCities.map((c) => ({ city: c.slug }))
}

export async function generateMetadata({ params }) {
  const { city: slug } = await params
  const city = getCityBySlug(slug)
  if (!city) return {}
  return buildMetadata({
    title: `Pharmacy POS & Medical Store Software in ${city.name}, Pakistan`,
    description: `Best cloud pharmacy POS software in ${city.name} (${city.province}). 8-second barcode & loose-tablet billing, automatic FEFO expiry control, Patient Khata, offline sync, and FBR Tier-1 e-invoicing for pharmacies in ${city.hub}.`,
    path: `/pharmacy-software/${city.slug}`,
    keywords: [
      `pharmacy software in ${city.name}`,
      `medical store software ${city.name}`,
      `pharmacy POS ${city.name}`,
      `FBR Tier 1 pharmacy software ${city.name}`,
    ],
  })
}

export default async function CityLandingPage({ params }) {
  const { city: slug } = await params
  const city = getCityBySlug(slug)
  if (!city) notFound()

  const cityFaqs = [
    {
      q: `Does Ease Pharma work offline for pharmacies in ${city.name}?`,
      a: `Yes. Pharmacies in ${city.name} can continue billing at full speed during broadband outages or load-shedding. Invoices queue locally and sync automatically to the cloud and FBR when connectivity returns.`,
    },
    {
      q: `Is FBR Tier-1 e-invoicing supported in ${city.name}?`,
      a: `Yes. Every thermal receipt prints a live FBR USIN and QR code compliant with FBR Point of Sale Integration Rules 2020, along with your Drug Sale License and pharmacist PMDC number.`,
    },
    {
      q: `Can you migrate our existing stock list in ${city.name}?`,
      a: `Yes. Send us your existing Excel, CSV, or desktop POS stock export and our onboarding team maps your medicines, batches, and expiry dates for free — usually the same afternoon.`,
    },
  ]

  const localServiceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `${SITE_NAME} Pharmacy POS in ${city.name}`,
    provider: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    areaServed: {
      '@type': 'City',
      name: city.name,
      containedInPlace: {
        '@type': 'AdministrativeArea',
        name: city.province,
      },
    },
    serviceType: 'Cloud Pharmacy POS & Medical Store Management Software',
  }

  const nearbyCities = pakistanCities
    .filter((c) => c.slug !== city.slug && c.province === city.province)
    .slice(0, 6)

  return (
    <>
      <JsonLd data={localServiceLd} />
      <JsonLd data={faqJsonLd(cityFaqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Pakistan Cities', path: '/pharmacy-software' },
          { name: city.name, path: `/pharmacy-software/${city.slug}` },
        ])}
      />
      <Nav />
      <main id="main">
        <section className="hero-bg" style={{ paddingTop: 136, paddingBottom: 88, color: '#fff' }}>
          <div className="wrap">
            <nav aria-label="Breadcrumb" style={{ marginBottom: 22, fontSize: '13.5px', color: 'rgba(255,255,255,0.6)' }}>
              <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>Home</Link>
              {' / '}
              <Link href="/pharmacy-software" style={{ color: 'inherit', textDecoration: 'none' }}>Pakistan</Link>
              {' / '}
              <span style={{ color: '#fff', fontWeight: 600 }}>{city.name}</span>
            </nav>

            <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-center">
              <div>
                <span className="chip-ox" style={{ marginBottom: 18 }}>
                  {city.name}, {city.province}
                </span>
                <h1 className="h2" style={{ color: '#fff', fontSize: 'clamp(34px, 5vw, 54px)' }}>
                  Cloud Pharmacy POS Software in {city.name}.
                </h1>
                <p className="lede lede-dark" style={{ marginTop: 18 }}>
                  Built for retail pharmacies, medical stores, and hospital dispensaries across{' '}
                  {city.hub}. Bill in 8 seconds, automate FEFO expiry alerts, manage Patient
                  Khata, and print FBR Tier-1 QR receipts even offline.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 32 }}>
                  <Link href="/contact" className="btn btn-primary">
                    Book a demo in {city.name}
                  </Link>
                  <Link href="/pricing" className="btn btn-ghost-white">
                    View pricing
                  </Link>
                </div>
              </div>

              <div className="media-frame screen-frame bg-[#0f011a]">
                <img
                  src="/gifs/hero-pos.gif"
                  alt={`Ease Pharma POS software demo for ${city.name} pharmacies`}
                  className="w-full block"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section section-white">
          <div className="wrap">
            <h2 className="h2" style={{ color: 'var(--color-aub)', marginBottom: 36 }}>
              Why {city.name} pharmacies run on Ease Pharma
            </h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                [
                  'Offline-first during outages',
                  `Keep every counter in ${city.name} billing when fiber or power drops. Invoices sync automatically once internet returns.`,
                ],
                [
                  'Automatic FEFO batch control',
                  'Pick the nearest valid expiry batch automatically at checkout and catch 30, 60, and 90-day near-expiry stock before distributor return windows close.',
                ],
                [
                  'Built-in FBR Tier-1 & DRAP',
                  'Generate FBR USIN + QR receipts, controlled-drug PMDC logs, and cold-chain temperature records with zero manual paperwork.',
                ],
                [
                  'Strip, box & loose-tablet billing',
                  'Switch between full box, strip, or single tablet with Alt+U while Ease Pharma prorates price and fractional stock automatically.',
                ],
                [
                  'Digital Patient Khata',
                  'Track regular chronic patients with configurable credit limits and send itemized WhatsApp balance statements.',
                ],
                [
                  'Same-afternoon onboarding',
                  `Migrate from legacy desktop software or Excel sheets in ${city.name} with free column mapping and live staff training.`,
                ],
              ].map(([title, body]) => (
                <div key={title} className="card-light">
                  <h3 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-aub)', marginBottom: 8 }}>
                    {title}
                  </h3>
                  <p style={{ fontSize: '14.5px', color: 'var(--color-muted)', lineHeight: 1.65 }}>
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-ice">
          <div className="wrap">
            <h2 className="h3" style={{ color: 'var(--color-aub)', marginBottom: 24 }}>
              Frequently asked questions in {city.name}
            </h2>
            <div className="grid gap-4 md:grid-cols-3" style={{ marginBottom: 56 }}>
              {cityFaqs.map((f) => (
                <div key={f.q} className="card-light">
                  <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--color-aub)', marginBottom: 8 }}>
                    {f.q}
                  </h3>
                  <p style={{ fontSize: '14.5px', color: 'var(--color-muted)', lineHeight: 1.65 }}>
                    {f.a}
                  </p>
                </div>
              ))}
            </div>

            {nearbyCities.length > 0 && (
              <div>
                <h2 className="h3" style={{ color: 'var(--color-aub)', marginBottom: 20 }}>
                  Other cities in {city.province}
                </h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {nearbyCities.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/pharmacy-software/${c.slug}`}
                      className="btn btn-ghost"
                      style={{ background: '#fff' }}
                    >
                      {c.name}
                    </Link>
                  ))}
                  <Link href="/pharmacy-software" className="btn btn-primary">
                    All Pakistan cities →
                  </Link>
                </div>
              </div>
            )}
          </div>
        </section>

        <Closing />
      </main>
    </>
  )
}
