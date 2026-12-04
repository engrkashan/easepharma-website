import Link from 'next/link'
import Nav from '../../components/Nav'
import Closing from '../../components/Closing'
import JsonLd from '../../components/JsonLd'
import { pakistanCities } from '../../data/cities'
import { buildMetadata, breadcrumbJsonLd } from '../../lib/seo'

export const metadata = buildMetadata({
  title: 'Pharmacy POS Software Across All Cities in Pakistan',
  description:
    'Cloud pharmacy POS, FEFO batch & expiry software, Patient Khata, and FBR Tier-1 e-invoicing available in Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Quetta, and 40+ cities across Pakistan.',
  path: '/pharmacy-software',
})

export default function PakistanCitiesPage() {
  const provinces = Array.from(new Set(pakistanCities.map((c) => c.province)))

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Pakistan Cities', path: '/pharmacy-software' },
        ])}
      />
      <Nav />
      <main id="main">
        <section className="hero-bg" style={{ paddingTop: 140, paddingBottom: 80, color: '#fff' }}>
          <div className="wrap">
            <div style={{ maxWidth: 760 }}>
              <span className="chip-ox" style={{ marginBottom: 20 }}>
                Nationwide Coverage
              </span>
              <h1 className="h1" style={{ color: '#fff', fontSize: 'clamp(36px, 5.5vw, 62px)' }}>
                Pharmacy POS &amp; Medical Store Software Across Pakistan.
              </h1>
              <p className="lede lede-dark" style={{ marginTop: 18 }}>
                Serving community pharmacies, multi-branch groups, and hospital dispensaries
                across Punjab, Sindh, Khyber Pakhtunkhwa, Balochistan, AJK, and
                Gilgit-Baltistan with offline-first billing and built-in FBR Tier-1
                compliance.
              </p>
            </div>
          </div>
        </section>

        <section className="section section-ice">
          <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
            {provinces.map((province) => (
              <div key={province}>
                <h2 className="h3" style={{ color: 'var(--color-aub)', marginBottom: 20 }}>
                  {province}
                </h2>
                <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {pakistanCities
                    .filter((c) => c.province === province)
                    .map((city) => (
                      <Link
                        key={city.slug}
                        href={`/pharmacy-software/${city.slug}`}
                        className="card-light no-underline"
                        style={{ padding: 20 }}
                      >
                        <div style={{ fontSize: '17px', fontWeight: 700, color: 'var(--color-aub)', marginBottom: 4 }}>
                          {city.name}
                        </div>
                        <div style={{ fontSize: '13px', color: 'var(--color-muted)', lineHeight: 1.5 }}>
                          {city.hub}
                        </div>
                      </Link>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <Closing />
      </main>
    </>
  )
}
