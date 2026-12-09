import { User } from 'lucide-react'
import { ABOUT_PILLARS, QUICK_FACTS } from '../data/portfolio'

export default function About() {
  return (
    <section id="about" className="spatial-section">
      <div className="spatial-container">
        <div className="reveal-block">
          <span className="section-pill">
            <User size={12} /> About Me
          </span>
          <h2 className="section-heading">Engineering From First Principles.</h2>
        </div>

        <div
          className="reveal-block"
          style={{
            marginTop: '2.25rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(295px, 1fr))',
            gap: '2.25rem',
            alignItems: 'center',
          }}
        >
          {/* Bio & Facts */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
            <h3
              className="font-display"
              style={{
                margin: 0,
                fontSize: 'clamp(1.25rem, 2.2vw, 1.55rem)',
                fontWeight: 700,
                lineHeight: 1.35,
                color: 'var(--text-primary)',
              }}
            >
              I&apos;m Prem Dipak Thoke — building reliable backend services and applied AI products.
            </h3>

            <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.75, fontSize: '0.98rem' }}>
              With a Diploma in Information Technology from Nashik and ongoing B.Tech studies in
              Electronics &amp; Computer Science at Vidyalankar Institute of Technology in Mumbai, I
              work across <strong style={{ color: 'var(--text-primary)' }}>Java Full-Stack</strong>{' '}
              (Spring Boot, JDBC, MySQL) and the{' '}
              <strong style={{ color: 'var(--text-primary)' }}>MERN</strong> stack (React, Node.js,
              Express, MongoDB).
            </p>

            <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.75, fontSize: '0.98rem' }}>
              Through internships in AI chatbot automation and native Android development—alongside
              projects like <strong style={{ color: 'var(--cyan)' }}>Verix AI</strong> and{' '}
              <strong style={{ color: 'var(--indigo-bright)' }}>CodeWhispererAI</strong>—I focus on
              turning complex APIs, LLMs, and cryptographic checks into fast, intuitive user
              experiences.
            </p>

            <div
              style={{
                marginTop: '0.5rem',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
                gap: '0.75rem',
              }}
            >
              {QUICK_FACTS.map((fact) => (
                <article
                  key={fact.label}
                  className="glass-panel"
                  style={{ padding: '0.9rem 1rem', borderRadius: '14px' }}
                >
                  <div
                    className="font-mono-code"
                    style={{ fontSize: '0.66rem', color: 'var(--cyan)' }}
                  >
                    {fact.label}
                  </div>
                  <div
                    style={{
                      marginTop: '0.3rem',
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

          {/* Spatial Portrait Frame */}
          <figure
            className="glass-panel"
            style={{
              margin: 0,
              padding: '0.95rem',
              maxWidth: '430px',
              width: '100%',
              justifySelf: 'center',
            }}
          >
            <div
              style={{
                position: 'relative',
                aspectRatio: '10 / 9.2',
                borderRadius: '12px',
                overflow: 'hidden',
                border: '1px solid var(--border-subtle)',
                backgroundColor: '#07080d',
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
                }}
              />
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, transparent 58%, rgba(7,8,13,0.72) 100%)',
                  pointerEvents: 'none',
                }}
              />
            </div>

            <figcaption
              className="font-mono-code"
              style={{
                marginTop: '0.8rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: '0.7rem',
                color: 'var(--text-secondary)',
              }}
            >
              <span>PREM DIPAK THOKE</span>
              <span style={{ color: 'var(--cyan)' }}>MUMBAI · NASHIK, IN</span>
            </figcaption>
          </figure>
        </div>

        {/* 3 Focus Pillars */}
        <div
          className="reveal-block"
          style={{
            marginTop: '2.25rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1rem',
          }}
        >
          {ABOUT_PILLARS.map((pillar) => (
            <article
              key={pillar.eyebrow}
              className="glass-panel"
              style={{ padding: '1.4rem 1.45rem', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}
            >
              <div
                className="font-mono-code"
                style={{ fontSize: '0.7rem', color: 'var(--indigo-bright)' }}
              >
                {pillar.eyebrow}
              </div>
              <h3
                className="font-display"
                style={{ margin: 0, fontSize: '1.14rem', fontWeight: 700, color: 'var(--text-primary)' }}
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
