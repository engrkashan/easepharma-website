import Nav from '../../components/Nav'
import Pricing from '../../components/Pricing'
import Faq from '../../components/Faq'
import Closing from '../../components/Closing'
import JsonLd from '../../components/JsonLd'
import { faqs } from '../../content'
import { buildMetadata, breadcrumbJsonLd, faqJsonLd } from '../../lib/seo'

export const metadata = buildMetadata({
  title: 'Pricing',
  description:
    'Simple monthly plans for single-store community pharmacies, multi-outlet groups, and hospital dispensaries in Pakistan. Free data migration included.',
  path: '/pricing',
})

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Pricing', path: '/pricing' },
        ])}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <Nav />
      <main id="main">
        <section
          className="hero-bg"
          style={{ paddingTop: 140, paddingBottom: 72, color: '#fff' }}
        >
          <div className="wrap">
            <div style={{ maxWidth: 680 }}>
              <span className="chip-ox" style={{ marginBottom: 20 }}>
                Transparent Plans
              </span>
              <h1 className="h1" style={{ color: '#fff', fontSize: 'clamp(38px, 6vw, 66px)' }}>
                Predictable pricing for every pharmacy counter.
              </h1>
              <p className="lede lede-dark" style={{ marginTop: 18 }}>
                No per-invoice charges, no proprietary hardware lock-in, and free assisted
                migration from your existing software or Excel.
              </p>
            </div>
          </div>
        </section>

        <Pricing />
        <Faq />
        <Closing />
      </main>
    </>
  )
}
