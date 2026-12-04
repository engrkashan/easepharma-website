import Nav from '../../components/Nav'
import Closing from '../../components/Closing'
import JsonLd from '../../components/JsonLd'
import BlogIndexClient from '../../components/BlogIndexClient'
import { blogPostSummaries } from '../../data/blog'
import { buildMetadata, breadcrumbJsonLd } from '../../lib/seo'

export const metadata = buildMetadata({
  title: 'Pharmacy Operations & POS Blog (840+ Guides)',
  description:
    '840+ practical guides for Pakistani pharmacies across every city on FBR Tier-1 e-invoicing, FEFO expiry control, DRAP compliance, patient Khata, and cloud POS.',
  path: '/blog',
})

export default function BlogPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'Blog', path: '/blog' },
        ])}
      />
      <Nav />
      <main id="main">
        <section
          className="hero-bg"
          style={{ paddingTop: 140, paddingBottom: 80, color: '#fff' }}
        >
          <div className="wrap">
            <div style={{ maxWidth: 700 }}>
              <span className="chip-ox" style={{ marginBottom: 20 }}>
                Resources &amp; Guides
              </span>
              <h1 className="h1" style={{ color: '#fff', fontSize: 'clamp(38px, 6vw, 66px)' }}>
                Pharmacy operations, compliance, and margin playbooks.
              </h1>
              <p className="lede lede-dark" style={{ marginTop: 18 }}>
                Written for community pharmacies, chains, and hospital dispensaries across
                Pakistan.
              </p>
            </div>
          </div>
        </section>

        <section className="section section-ice">
          <div className="wrap">
            <BlogIndexClient posts={blogPostSummaries} />
          </div>
        </section>

        <Closing />
      </main>
    </>
  )
}
