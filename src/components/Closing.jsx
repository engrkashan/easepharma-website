import Link from 'next/link'
import Logo from './Logo'
import { links } from '../content'

const footerColumns = [
  {
    heading: 'Product',
    items: [
      ['All Features', '/features'],
      ['Keyboard-First POS', '/features/keyboard-first-pos'],
      ['FEFO & Expiry Control', '/features/fefo-stock-and-expiry'],
      ['FBR Tier-1 & DRAP', '/features/fbr-drap-compliance'],
      ['Zento AI Copilot', '/features/zento-ai-copilot'],
      ['Patient Khata', '/features/patient-khata'],
      ['Control Tower Reports', '/features/control-tower-insights'],
    ],
  },
  {
    heading: 'Solutions',
    items: [
      ['Zero-Downtime Migration', '/features/data-migration'],
      ['Pakistan Cities Coverage', '/pharmacy-software'],
      ['Pricing Plans', '/pricing'],
      ['Book a Live Demo', '/contact'],
      ['Pharmacy Sign In', links.signIn],
    ],
  },
  {
    heading: 'Resources',
    items: [
      ['Pharmacy Blog (800+ Guides)', '/blog'],
      ['FBR Tier-1 Pharmacy Guide', '/blog/fbr-tier-1-pos-integration-guide-pakistani-pharmacies'],
      ['FEFO vs FIFO Guide', '/blog/fefo-vs-fifo-pharmacy-expiry-management'],
      ['Cloud Migration Checklist', '/blog/migrate-from-legacy-desktop-to-cloud-pos'],
      ['About EaseZen Solutions', '/about'],
      ['Privacy Policy', '/privacy'],
      ['Terms of Service', '/terms'],
    ],
  },
]

export default function Closing() {
  return (
    <>
      <section
        id="demo"
        style={{
          paddingTop: '88px',
          paddingBottom: '88px',
          background: 'var(--color-aub)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 820,
            height: 440,
            borderRadius: '50%',
            background:
              'radial-gradient(ellipse, rgba(96,0,16,.5) 0%, rgba(26,1,44,.4) 55%, transparent 75%)',
            filter: 'blur(70px)',
            pointerEvents: 'none',
          }}
          aria-hidden="true"
        />

        <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
          <div
            style={{
              background:
                'linear-gradient(135deg, rgba(255,255,255,.06) 0%, rgba(96,0,16,.22) 100%)',
              border: '1px solid rgba(255,255,255,.14)',
              borderRadius: 24,
              padding: '56px 36px',
            }}
          >
            <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:items-end">
              <div>
                <div
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,.55)',
                    marginBottom: 12,
                  }}
                >
                  Same-Afternoon Onboarding
                </div>
                <h2
                  style={{
                    fontSize: 'clamp(30px, 4.5vw, 48px)',
                    fontWeight: 800,
                    color: '#fff',
                    letterSpacing: '-0.03em',
                    lineHeight: 1.08,
                    maxWidth: '18ch',
                  }}
                >
                  See your pharmacy running on Ease Pharma.
                </h2>
                <p
                  style={{
                    marginTop: 16,
                    fontSize: '16.5px',
                    color: 'rgba(255,255,255,.68)',
                    maxWidth: '42ch',
                    lineHeight: 1.65,
                  }}
                >
                  We walk your team through an 8-second prescription bill, FEFO batch
                  selection, and an FBR Tier-1 thermal receipt on a live store. Free migration
                  from your existing software or Excel included.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-end">
                <Link
                  href="/contact"
                  className="btn btn-primary"
                  style={{
                    padding: '14px 30px',
                    fontSize: '15.5px',
                    width: '100%',
                    maxWidth: 260,
                  }}
                >
                  Book a live demo
                </Link>
                <Link
                  href="/pricing"
                  className="btn btn-ghost-white"
                  style={{
                    padding: '14px 30px',
                    fontSize: '15.5px',
                    width: '100%',
                    maxWidth: 260,
                  }}
                >
                  View pricing plans
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer
        style={{
          borderTop: '1px solid rgba(255,255,255,.08)',
          background: '#120020',
          paddingTop: 64,
          paddingBottom: 40,
        }}
      >
        <div className="wrap">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1fr]">
            <div>
              <Link href="/" aria-label="Ease Pharma home" style={{ display: 'inline-block' }}>
                <Logo white height={44} />
              </Link>
              <p
                style={{
                  marginTop: 14,
                  fontSize: '14px',
                  color: 'rgba(255,255,255,.55)',
                  lineHeight: 1.65,
                  maxWidth: '30ch',
                }}
              >
                Cloud pharmacy POS, FEFO batch &amp; expiry control, Patient Khata, and FBR
                Tier-1 e-invoicing built for Pakistani pharmacies.
              </p>
              <p
                style={{
                  marginTop: 14,
                  fontSize: '13px',
                  color: 'rgba(255,255,255,.4)',
                }}
              >
                A product of EaseZen Solutions · Islamabad, Pakistan
              </p>
              <p
                style={{
                  marginTop: 4,
                  fontSize: '13px',
                  color: 'rgba(255,255,255,.55)',
                }}
              >
                hello@easepharma.store
              </p>
            </div>

            {footerColumns.map((col) => (
              <div key={col.heading}>
                <div
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    color: 'rgba(255,255,255,.85)',
                    marginBottom: 14,
                  }}
                >
                  {col.heading}
                </div>
                <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {col.items.map(([label, href]) => (
                    <li key={href}>
                      {href.startsWith('http') ? (
                        <a href={href} className="footer-link" style={{ minHeight: 36, fontSize: '13.5px' }}>
                          {label}
                        </a>
                      ) : (
                        <Link href={href} className="footer-link" style={{ minHeight: 36, fontSize: '13.5px' }}>
                          {label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 48,
              paddingTop: 24,
              borderTop: '1px solid rgba(255,255,255,.08)',
              fontSize: '13px',
              color: 'rgba(255,255,255,.4)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: 12,
            }}
          >
            <span>© {new Date().getFullYear()} Ease Pharma by EaseZen Solutions. All rights reserved.</span>
            <span>FBR Tier-1 POS · DRAP Audit-Ready · Offline-First Cloud</span>
          </div>
        </div>
      </footer>
    </>
  )
}
