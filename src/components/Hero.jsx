import Link from 'next/link'

export default function Hero() {
  return (
    <section
      id="top"
      data-enter=""
      className="hero-bg relative overflow-hidden"
      style={{
        paddingTop: '112px',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <div
        className="hero-glow-orb"
        style={{
          width: '780px',
          height: '460px',
          top: '-140px',
          left: '50%',
          transform: 'translateX(-50%)',
          background:
            'radial-gradient(ellipse, rgba(96,0,16,.55) 0%, rgba(26,1,44,.25) 55%, transparent 78%)',
          zIndex: 0,
        }}
        aria-hidden="true"
      />

      <div className="wrap relative" style={{ zIndex: 1 }}>
        <div
          style={{
            paddingTop: '28px',
            paddingBottom: '44px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div
            className="chip-ox hero-anim-1"
            style={{
              marginBottom: 24,
              background: 'rgba(255,255,255,0.07)',
              borderColor: 'rgba(255,255,255,0.16)',
              color: '#F7FCFF',
              fontWeight: 600,
            }}
          >
            FBR Tier-1 Integrated · Works Offline · Free Data Migration
          </div>

          <h1
            className="h1 hero-anim-2"
            style={{
              color: '#FFFFFF',
              maxWidth: '900px',
            }}
          >
            Cloud Pharmacy POS Built for Pakistan.
          </h1>

          <p
            className="lede lede-dark hero-anim-3"
            style={{
              marginTop: 22,
              textAlign: 'center',
              maxWidth: '58ch',
            }}
          >
            Bill prescriptions in 8 seconds with strip-and-box proration, stop expiry losses
            with automatic FEFO, track Patient Khata, and stay FBR Tier-1 compliant — even
            when the internet or power goes down.
          </p>

          <div
            className="hero-anim-3"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 12,
              justifyContent: 'center',
              marginTop: 32,
            }}
          >
            <Link
              href="/contact"
              className="btn btn-primary"
              style={{ padding: '14px 30px', fontSize: '15.5px' }}
            >
              Book a live demo
            </Link>
            <Link
              href="/features/data-migration"
              className="btn btn-ghost-white"
              style={{ padding: '14px 28px', fontSize: '15.5px' }}
            >
              Free data migration
            </Link>
          </div>

          <p
            className="hero-anim-3"
            style={{
              marginTop: 18,
              fontSize: '13.5px',
              color: 'rgba(247,252,255,0.55)',
              fontWeight: 500,
            }}
          >
            50,000+ Pakistani medicine database · Zero hidden FBR add-on fees · Live in one afternoon
          </p>
        </div>

        <div
          className="hero-anim-4"
          style={{
            position: 'relative',
            maxWidth: '1160px',
            margin: '0 auto',
            width: '100%',
            paddingBottom: '64px',
          }}
        >
          <div
            className="screen-frame media-frame"
            style={{
              position: 'relative',
              zIndex: 1,
              borderColor: 'rgba(255,255,255,0.14)',
              background: '#0f011a',
              boxShadow: '0 28px 80px -20px rgba(0,0,0,0.65)',
            }}
          >
            <div className="browser-chrome">
              <span className="chrome-dot" style={{ background: '#ff5f57' }} />
              <span className="chrome-dot" style={{ background: '#febc2e' }} />
              <span className="chrome-dot" style={{ background: '#28c840' }} />
              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  justifyContent: 'center',
                }}
              >
                <span
                  style={{
                    fontSize: '11.5px',
                    color: 'rgba(255,255,255,.45)',
                    fontWeight: 500,
                  }}
                >
                  app.easepharma.store/pos
                </span>
              </div>
            </div>

            <img
              src="/gifs/hero-pos.gif"
              alt="Ease Pharma cloud pharmacy POS billing screen"
              className="w-full block"
            />
          </div>
        </div>
      </div>

      <div
        style={{
          borderTop: '1px solid rgba(255,255,255,.08)',
          background: 'rgba(26,1,44,.9)',
        }}
      >
        <div
          className="wrap"
          style={{
            paddingTop: '18px',
            paddingBottom: '18px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <p
            style={{
              fontSize: '13px',
              color: 'rgba(247,252,255,.55)',
              fontWeight: 500,
            }}
          >
            Built for Pakistani pharmacies, chains, and hospital dispensaries
          </p>
          <ul
            style={{
              listStyle: 'none',
              margin: 0,
              padding: 0,
              display: 'flex',
              flexWrap: 'wrap',
              gap: '6px 20px',
              fontSize: '13px',
              fontWeight: 700,
              color: 'rgba(247,252,255,.6)',
            }}
          >
            {[
              'FBR Tier-1 POS',
              'DRAP Compliant',
              'Raast P2M',
              'PayPak / 1Link',
              'EasyPaisa',
              'JazzCash',
            ].map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
