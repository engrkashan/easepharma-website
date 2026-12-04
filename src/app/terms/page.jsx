import Nav from '../../components/Nav'
import Closing from '../../components/Closing'
import JsonLd from '../../components/JsonLd'
import { buildMetadata, breadcrumbJsonLd } from '../../lib/seo'

export const metadata = buildMetadata({
  title: 'Terms of Service',
  description:
    'Terms governing the use of Ease Pharma cloud pharmacy POS and inventory software by EaseZen Solutions.',
  path: '/terms',
})

export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Terms of Service', path: '/terms' },
        ])}
      />
      <Nav />
      <main id="main">
        <section className="hero-bg" style={{ paddingTop: 140, paddingBottom: 64, color: '#fff' }}>
          <div className="wrap" style={{ maxWidth: 820 }}>
            <h1 className="h2" style={{ color: '#fff' }}>Terms of Service</h1>
            <p className="lede lede-dark" style={{ marginTop: 14 }}>
              Terms for pharmacies and healthcare dispensaries using Ease Pharma by EaseZen
              Solutions.
            </p>
          </div>
        </section>

        <section className="section section-white">
          <div className="wrap" style={{ maxWidth: 820, display: 'flex', flexDirection: 'column', gap: 28 }}>
            <div>
              <h2 className="h3" style={{ color: 'var(--color-aub)', marginBottom: 10 }}>
                1. Pharmacy licensing responsibility
              </h2>
              <p style={{ fontSize: '16px', color: 'var(--color-body)', lineHeight: 1.7 }}>
                Each customer pharmacy is responsible for maintaining valid DRAP Drug Sale
                Licenses, pharmacist PMDC registrations, and FBR POS credentials configured in
                the platform.
              </p>
            </div>
            <div>
              <h2 className="h3" style={{ color: 'var(--color-aub)', marginBottom: 10 }}>
                2. Subscriptions and onboarding
              </h2>
              <p style={{ fontSize: '16px', color: 'var(--color-body)', lineHeight: 1.7 }}>
                Plans are billed according to your selected outlet count. Assisted data
                migration from supported legacy systems is included during onboarding.
              </p>
            </div>
            <div>
              <h2 className="h3" style={{ color: 'var(--color-aub)', marginBottom: 10 }}>
                3. Contact
              </h2>
              <p style={{ fontSize: '16px', color: 'var(--color-body)', lineHeight: 1.7 }}>
                Questions regarding these terms may be sent to hello@easepharma.store.
              </p>
            </div>
          </div>
        </section>
        <Closing />
      </main>
    </>
  )
}
