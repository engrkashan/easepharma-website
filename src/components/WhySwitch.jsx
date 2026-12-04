import Link from 'next/link'

const pillars = [
  {
    tag: 'vs Legacy Desktop Servers',
    title: 'Offline-first cloud, zero local server headaches',
    body: 'Never lose your store history to a crashed hard drive or trap yourself in the back office. Bill offline during load-shedding and check live margins from your phone.',
    href: '/features/data-migration',
    cta: 'See free data migration',
  },
  {
    tag: 'vs Add-On Tax Modules',
    title: 'FBR Tier-1 built in, with zero extra integration fees',
    body: 'Every receipt prints a verified USIN and FBR QR code out of the box. When broadband drops, invoices queue locally and sync automatically to protect you from penalties.',
    href: '/features/fbr-drap-compliance',
    cta: 'See FBR & DRAP compliance',
  },
  {
    tag: 'vs General Retail POS',
    title: 'Purpose-built for medicines, FEFO, and Patient Khata',
    body: 'General retail software treats medicine like groceries. Ease Pharma enforces First-Expired, First-Out batches, box-to-strip proration, salt lookups, and Patient Udhaar Khata.',
    href: '/features/fefo-stock-and-expiry',
    cta: 'See FEFO & Khata',
  },
]

export default function WhySwitch() {
  return (
    <section className="section section-white" style={{ paddingTop: 72, paddingBottom: 72, borderBottom: '1px solid var(--color-line)' }}>
      <div className="wrap">
        <div style={{ maxWidth: 680, marginBottom: 40 }}>
          <div
            style={{
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: 'var(--color-ox)',
              marginBottom: 10,
            }}
          >
            Why Pakistani Pharmacies Switch
          </div>
          <h2 className="h2" style={{ color: 'var(--color-aub)' }}>
            Outgrown desktop servers and general retail POS?
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="card-light flex flex-col justify-between no-underline"
            >
              <div>
                <div
                  style={{
                    fontSize: '11.5px',
                    fontWeight: 700,
                    color: 'var(--color-ox)',
                    marginBottom: 10,
                  }}
                >
                  {item.tag}
                </div>
                <h3
                  style={{
                    fontSize: '19px',
                    fontWeight: 700,
                    color: 'var(--color-aub)',
                    lineHeight: 1.3,
                    marginBottom: 10,
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    fontSize: '14.5px',
                    color: 'var(--color-muted)',
                    lineHeight: 1.65,
                  }}
                >
                  {item.body}
                </p>
              </div>
              <div
                style={{
                  marginTop: 20,
                  fontSize: '13.5px',
                  fontWeight: 700,
                  color: 'var(--color-ox)',
                }}
              >
                {item.cta} →
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
