import { ABOUT_PILLARS, QUICK_FACTS } from '../data/portfolio'

export default function About() {
  return (
    <section id="about" className="dossier-section">
      <div className="dossier-container">
        {/* Header */}
        <div className="reveal-block">
          <div className="section-eyebrow">01 / PREM THOKE</div>
          <h2 className="section-heading">MORE THAN JUST CODE.</h2>
          <p
            className="font-mono-label"
            style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.7rem' }}
          >
            THE ENGINEER BEHIND THE PROJECTS · MUMBAI &amp; NASHIK, MAHARASHTRA
          </p>
        </div>

        {/* Bio + Personal Field Portrait */}
        <div
          className="reveal-block"
          style={{
            marginTop: '2.5rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
            gap: '2.25rem',
            alignItems: 'start',
          }}
        >
          {/* Bio Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            <h3
              className="font-slab"
              style={{
                fontSize: 'clamp(1.25rem, 2.2vw, 1.55rem)',
                fontWeight: 600,
                lineHeight: 1.35,
                color: 'var(--text-primary)',
                margin: 0,
              }}
            >
              I&apos;m Prem Dipak Thoke, an Electronics &amp; Computer Science undergraduate focused on
              full-stack systems and applied AI.
            </h3>

            <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.75, fontSize: '0.98rem' }}>
              With a foundation in Information Technology from Nashik and ongoing B.Tech studies at
              Vidyalankar Institute of Technology in Mumbai, I build across both the{' '}
              <strong style={{ color: 'var(--text-primary)' }}>Java Full-Stack</strong> ecosystem
              (Spring Boot, JDBC, MySQL, OOP) and the{' '}
              <strong style={{ color: 'var(--text-primary)' }}>MERN</strong> stack (React, Node.js,
              Express, MongoDB).
            </p>

            <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.75, fontSize: '0.98rem' }}>
              Across internships in AI chatbot engineering and native Android development, as well as
              projects like <strong style={{ color: 'var(--text-primary)' }}>Verix AI</strong> and{' '}
              <strong style={{ color: 'var(--text-primary)' }}>CodeWhispererAI</strong>, I enjoy
              connecting clean user interfaces with dependable APIs, cloud infrastructure, and
              verifiable trust layers.
            </p>

            {/* Quick Facts Grid */}
            <div
              style={{
                marginTop: '0.75rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
                gap: '0.75rem',
              }}
            >
              {QUICK_FACTS.map((fact) => (
                <article
                  key={fact.label}
                  className="dossier-card"
                  style={{ padding: '0.9rem 1rem' }}
                >
                  <div
                    className="font-mono-label"
                    style={{ fontSize: '0.64rem', color: 'var(--accent-ice)' }}
                  >
                    {fact.label}
                  </div>
                  <div
                    style={{
                      marginTop: '0.32rem',
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                    }}
                  >
                    {fact.value}
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Personal Editorial Portrait Dossier Frame */}
          <figure
            className="dossier-card"
            style={{
              margin: 0,
              padding: '0.95rem',
              maxWidth: '440px',
              width: '100%',
              justifySelf: 'center',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '0.7rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.65rem',
                letterSpacing: '0.14em',
                color: 'var(--text-muted)',
              }}
            >
              <span>FIG. 02 · FIELD PORTRAIT</span>
              <span style={{ color: 'var(--accent-crimson)' }}>PREM THOKE</span>
            </div>

            <div
              style={{
                position: 'relative',
                aspectRatio: '10 / 9.2',
                overflow: 'hidden',
                border: '1px solid var(--border-hairline)',
                backgroundColor: '#120e0e',
              }}
            >
              <img
                src="/images/prem-portrait.jpg"
                alt="Prem Dipak Thoke standing in front of snow-capped Himalayan peaks"
                loading="lazy"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center 25%',
                  display: 'block',
                  filter: 'contrast(1.04) saturate(0.95)',
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, transparent 60%, rgba(23,19,19,0.65) 100%)',
                  pointerEvents: 'none',
                }}
              />
            </div>

            <figcaption
              style={{
                marginTop: '0.75rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.66rem',
                letterSpacing: '0.1em',
                color: 'var(--text-secondary)',
              }}
            >
              <span>HIMALAYAN PASS · FIELD NOTE</span>
              <span style={{ color: 'var(--accent-ice)' }}>AVAILABLE FOR WORK</span>
            </figcaption>
          </figure>
        </div>

        {/* 3 Pillar Cards */}
        <div
          className="reveal-block"
          style={{
            marginTop: '2.5rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1rem',
          }}
        >
          {ABOUT_PILLARS.map((pillar) => (
            <article
              key={pillar.eyebrow}
              className="dossier-card"
              style={{ padding: '1.4rem 1.45rem', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}
            >
              <div
                className="font-mono-label"
                style={{ fontSize: '0.68rem', color: 'var(--accent-crimson)' }}
              >
                {pillar.eyebrow}
              </div>
              <h3
                className="font-slab"
                style={{ margin: 0, fontSize: '1.15rem', fontWeight: 600, color: 'var(--text-primary)' }}
              >
                {pillar.title}
              </h3>
              <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.65, color: 'var(--text-secondary)' }}>
                {pillar.body}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
