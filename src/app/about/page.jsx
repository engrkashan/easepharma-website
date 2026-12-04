import Link from 'next/link'
import Nav from '../../components/Nav'
import Closing from '../../components/Closing'
import JsonLd from '../../components/JsonLd'
import { buildMetadata, breadcrumbJsonLd } from '../../lib/seo'

export const metadata = buildMetadata({
  title: 'About Ease Pharma',
  description:
    'Built by EaseZen Solutions in Islamabad to give Pakistani community pharmacies, chains, and hospital dispensaries fast cloud POS, FEFO expiry control, and FBR compliance.',
  path: '/about',
})

const principles = [
  {
    title: 'Built for Pakistani pharmacy realities',
    body: 'Loose-tablet dispensing, Urdu-friendly workflows, Raast P2M QR, EasyPaisa, JazzCash, and offline billing during broadband drops are core features—not afterthoughts.',
  },
  {
    title: 'Zero hardware lock-in',
    body: 'Run Ease Pharma on your existing Windows PC, Android tablet, standard USB barcode scanner, and 58mm or 80mm thermal printer.',
  },
  {
    title: 'You own your pharmacy data',
    body: 'Nightly encrypted backups go straight to your own Google Drive. Export your stock, patient Khata, and sales ledgers at any time.',
  },
]

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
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
                About EaseZen Solutions
              </span>
              <h1 className="h1" style={{ color: '#fff', fontSize: 'clamp(38px, 6vw, 66px)' }}>
                Modern pharmacy software engineered in Islamabad.
              </h1>
              <p className="lede lede-dark" style={{ marginTop: 20 }}>
                Ease Pharma is built by EaseZen Solutions to replace slow, desktop-bound
                pharmacy tools with fast, reliable cloud software tailored for Pakistan.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 32 }}>
                <Link href="/features" className="btn btn-primary">
                  Explore features
                </Link>
                <Link href="/contact" className="btn btn-ghost-white">
                  Talk to our team
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-white">
          <div className="wrap">
            <div style={{ maxWidth: 640, marginBottom: 48 }}>
              <h2 className="h2" style={{ color: 'var(--color-aub)' }}>
                Why we built Ease Pharma
              </h2>
              <p className="lede lede-light" style={{ marginTop: 16 }}>
                Pharmacies in Pakistan juggle strict DRAP batch traceability, FBR Tier-1
                e-invoicing, thin retail margins, and high counter rush—yet most software was
                built decades ago for single back-office PCs.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {principles.map((p) => (
                <div key={p.title} className="card-light">
                  <h3 style={{ fontSize: '19px', fontWeight: 700, color: 'var(--color-aub)', marginBottom: 10 }}>
                    {p.title}
                  </h3>
                  <p style={{ fontSize: '15px', color: 'var(--color-muted)', lineHeight: 1.65 }}>
                    {p.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Closing />
      </main>
    </>
  )
}
