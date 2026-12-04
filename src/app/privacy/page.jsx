import Nav from '../../components/Nav'
import Closing from '../../components/Closing'
import JsonLd from '../../components/JsonLd'
import { buildMetadata, breadcrumbJsonLd } from '../../lib/seo'

export const metadata = buildMetadata({
  title: 'Privacy Policy',
  description:
    'How Ease Pharma handles pharmacy sales records, patient Khata ledgers, and encrypted Google Drive backups.',
  path: '/privacy',
})

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy' },
        ])}
      />
      <Nav />
      <main id="main">
        <section className="hero-bg" style={{ paddingTop: 140, paddingBottom: 64, color: '#fff' }}>
          <div className="wrap" style={{ maxWidth: 820 }}>
            <h1 className="h2" style={{ color: '#fff' }}>Privacy Policy</h1>
            <p className="lede lede-dark" style={{ marginTop: 14 }}>
              Your pharmacy data belongs to your pharmacy. We do not sell, broker, or share
              your inventory or patient records.
            </p>
          </div>
        </section>

        <section className="section section-white">
          <div className="wrap" style={{ maxWidth: 820, display: 'flex', flexDirection: 'column', gap: 28 }}>
            <div>
              <h2 className="h3" style={{ color: 'var(--color-aub)', marginBottom: 10 }}>
                1. Data ownership and backups
              </h2>
              <p style={{ fontSize: '16px', color: 'var(--color-body)', lineHeight: 1.7 }}>
                Ease Pharma stores operational POS records securely and supports nightly
                encrypted backups directly to your pharmacy&apos;s own Google Drive account.
              </p>
            </div>
            <div>
              <h2 className="h3" style={{ color: 'var(--color-aub)', marginBottom: 10 }}>
                2. Regulatory transmissions
              </h2>
              <p style={{ fontSize: '16px', color: 'var(--color-body)', lineHeight: 1.7 }}>
                When FBR Tier-1 integration is enabled by your pharmacy, invoice payloads are
                transmitted strictly to FBR endpoints required for fiscalization and USIN QR
                generation.
              </p>
            </div>
            <div>
              <h2 className="h3" style={{ color: 'var(--color-aub)', marginBottom: 10 }}>
                3. Contact
              </h2>
              <p style={{ fontSize: '16px', color: 'var(--color-body)', lineHeight: 1.7 }}>
                For privacy or data export inquiries, contact EaseZen Solutions at
                hello@easepharma.store.
              </p>
            </div>
          </div>
        </section>
        <Closing />
      </main>
    </>
  )
}
