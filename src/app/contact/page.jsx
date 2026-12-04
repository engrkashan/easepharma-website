import Nav from '../../components/Nav'
import Closing from '../../components/Closing'
import JsonLd from '../../components/JsonLd'
import ContactForm from '../../components/ContactForm'
import { buildMetadata, breadcrumbJsonLd } from '../../lib/seo'

export const metadata = buildMetadata({
  title: 'Book a Demo & Contact',
  description:
    'Book a 15-minute live walkthrough of Ease Pharma POS, request free stock data migration, or contact our Islamabad onboarding team.',
  path: '/contact',
})

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ])}
      />
      <Nav />
      <main id="main">
        <section
          className="hero-bg"
          style={{ paddingTop: 140, paddingBottom: 72, color: '#fff' }}
        >
          <div className="wrap">
            <div style={{ maxWidth: 680 }}>
              <span className="chip-ox" style={{ marginBottom: 20 }}>
                Live Demo &amp; Onboarding
              </span>
              <h1 className="h1" style={{ color: '#fff', fontSize: 'clamp(38px, 6vw, 64px)' }}>
                See Ease Pharma on a live counter.
              </h1>
              <p className="lede lede-dark" style={{ marginTop: 18 }}>
                Walk through a real prescription bill, FEFO batch selection, and FBR Tier-1
                receipt with our Islamabad product team.
              </p>
            </div>
          </div>
        </section>

        <section className="section section-ice">
          <div className="wrap">
            <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="card-light">
                  <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-ox)', marginBottom: 8 }}>
                    Sales &amp; Migration
                  </div>
                  <h2 style={{ fontSize: '20px', fontWeight: 700, color: 'var(--color-aub)', marginBottom: 8 }}>
                    Free same-afternoon onboarding
                  </h2>
                  <p style={{ fontSize: '14.5px', color: 'var(--color-muted)', lineHeight: 1.65 }}>
                    Send us your existing POS export or Excel sheet and we prepare a
                    staging preview of your pharmacy inventory before your team goes live.
                  </p>
                </div>

                <div className="card-light">
                  <div style={{ fontSize: '12px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-ox)', marginBottom: 8 }}>
                    Office
                  </div>
                  <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--color-aub)' }}>
                    EaseZen Solutions
                  </div>
                  <p style={{ fontSize: '14.5px', color: 'var(--color-muted)', marginTop: 4 }}>
                    Islamabad, Pakistan
                  </p>
                  <p style={{ fontSize: '14.5px', color: 'var(--color-muted)', marginTop: 8 }}>
                    hello@easepharma.store
                  </p>
                </div>
              </div>

              <ContactForm />
            </div>
          </div>
        </section>

        <Closing />
      </main>
    </>
  )
}
