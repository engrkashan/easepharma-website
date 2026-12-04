import Link from 'next/link'
import Nav from '../../components/Nav'
import Closing from '../../components/Closing'
import JsonLd from '../../components/JsonLd'
import { featureDetails } from '../../data/features'
import { buildMetadata, breadcrumbJsonLd } from '../../lib/seo'

export const metadata = buildMetadata({
  title: 'Pharmacy POS Features',
  description:
    'Explore Ease Pharma modules: keyboard-first barcode POS, FEFO expiry control, FBR Tier-1 e-invoicing, Zento AI, patient Khata, Control Tower analytics, and free data migration.',
  path: '/features',
})

export default function FeaturesPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Features', path: '/features' },
        ])}
      />
      <Nav />
      <main id="main">
        <section
          className="hero-bg"
          style={{ paddingTop: 140, paddingBottom: 88, color: '#fff' }}
        >
          <div className="wrap">
            <div style={{ maxWidth: 740 }}>
              <span className="chip-ox" style={{ marginBottom: 20 }}>
                Platform Modules
              </span>
              <h1 className="h1" style={{ color: '#fff', fontSize: 'clamp(38px, 6vw, 68px)' }}>
                Every workflow in a Pakistani pharmacy, unified.
              </h1>
              <p className="lede lede-dark" style={{ marginTop: 20 }}>
                From 8-second counter billing and FEFO batch control to FBR Tier-1 fiscalization
                and Zento AI forecasting — inspect each module in detail.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 32 }}>
                <Link href="/contact" className="btn btn-primary">
                  Book a live demo
                </Link>
                <Link href="/pricing" className="btn btn-ghost-white">
                  View pricing
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-ice">
          <div className="wrap">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featureDetails.map((feature) => (
                <Link
                  key={feature.slug}
                  href={`/features/${feature.slug}`}
                  className="card-light flex flex-col justify-between no-underline"
                >
                  <div>
                    <div
                      style={{
                        fontSize: '11.5px',
                        fontWeight: 700,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        color: 'var(--color-ox)',
                        marginBottom: 10,
                      }}
                    >
                      {feature.category}
                    </div>
                    <h2
                      style={{
                        fontSize: '22px',
                        fontWeight: 700,
                        color: 'var(--color-aub)',
                        lineHeight: 1.2,
                        marginBottom: 12,
                      }}
                    >
                      {feature.name}
                    </h2>
                    <p
                      style={{
                        fontSize: '14.5px',
                        color: 'var(--color-muted)',
                        lineHeight: 1.65,
                      }}
                    >
                      {feature.summary}
                    </p>
                  </div>
                  <div
                    style={{
                      marginTop: 24,
                      fontSize: '14px',
                      fontWeight: 700,
                      color: 'var(--color-ox)',
                    }}
                  >
                    Explore module →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <Closing />
      </main>
    </>
  )
}
