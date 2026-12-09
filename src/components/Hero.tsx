import { Suspense, lazy } from 'react'
import { ArrowDown, ArrowRight, Download } from 'lucide-react'
import { CONTACT_INFO } from '../data/portfolio'

const GlacierSphere = lazy(() => import('./GlacierSphere'))

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        paddingTop: 'clamp(2.5rem, 6vw, 4.75rem)',
        paddingBottom: 'clamp(2.5rem, 5vw, 4rem)',
        position: 'relative',
      }}
    >
      <div className="dossier-container">
        <div className="hero-grid">
          {/* Left Editorial Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.45rem' }}>
            <div className="section-eyebrow">
              PT / 001 SOFTWARE DEVELOPER · FULL-STACK &amp; AI ENGINEERING
            </div>

            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(3.15rem, 7.6vw, 5.8rem)',
                fontWeight: 700,
                lineHeight: 0.95,
                letterSpacing: '-0.025em',
                margin: 0,
                color: 'var(--text-primary)',
              }}
            >
              PREM{' '}
              <span style={{ color: 'var(--accent-crimson)', display: 'inline-block' }}>
                THOKE.
              </span>
            </h1>

            {/* Editorial Summary Dossier Card */}
            <div
              className="dossier-card"
              style={{
                padding: '1.35rem 1.45rem',
                borderLeft: '2px solid var(--accent-crimson)',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.65rem',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                }}
              >
                <span
                  className="font-mono-label"
                  style={{ fontSize: '0.7rem', color: 'var(--accent-ice)' }}
                >
                  JAVA / MERN / AI
                </span>
                <span
                  className="font-mono-label"
                  style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}
                >
                  VIT MUMBAI · B.TECH ECS
                </span>
              </div>

              <div
                className="font-slab"
                style={{
                  fontSize: '0.98rem',
                  fontWeight: 600,
                  color: 'var(--text-primary)',
                }}
              >
                Software Developer · Java Full-Stack Developer · AI &amp; Blockchain Builder
              </div>

              <p
                style={{
                  margin: 0,
                  fontSize: '0.95rem',
                  lineHeight: 1.65,
                  color: 'var(--text-secondary)',
                }}
              >
                I&apos;m an Electronics &amp; Computer Science undergraduate who learns by shipping
                real systems. Focused on scalable full-stack web apps, REST APIs, conversational AI,
                and tamper-proof blockchain verification.
              </p>
            </div>

            {/* Action Row */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center' }}>
              <a href="#projects" className="btn-crimson">
                Explore projects <ArrowRight size={14} />
              </a>
              <a
                href={CONTACT_INFO.resumePath}
                download="Prem_Dipak_Thoke_Resume.pdf"
                className="btn-outline"
              >
                Download résumé <Download size={14} />
              </a>
            </div>

            <div
              className="font-mono-label"
              style={{
                fontSize: '0.68rem',
                color: 'var(--text-muted)',
                paddingTop: '0.35rem',
                borderTop: '1px solid var(--border-hairline)',
              }}
            >
              FULL-STACK ENGINEERING · AI CHATBOTS &amp; LLMS · ANDROID · CLOUD
            </div>
          </div>

          {/* Right Interactive 3D HUD Frame */}
          <div
            className="dossier-card"
            style={{
              position: 'relative',
              padding: '1.15rem',
              minHeight: '360px',
              height: 'clamp(340px, 42vw, 470px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              overflow: 'hidden',
              background:
                'radial-gradient(circle at 50% 45%, rgba(224,72,86,0.09) 0%, rgba(23,19,19,0.96) 72%)',
            }}
          >
            {/* Top HUD markers */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                position: 'relative',
                zIndex: 2,
                fontFamily: 'var(--font-mono)',
                fontSize: '0.66rem',
                letterSpacing: '0.14em',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
              }}
            >
              <span>PREM THOKE</span>
              <span style={{ color: 'var(--accent-ice)' }}>FIG. 01 · SYSTEMS IN MOTION</span>
            </div>

            {/* Center 3D WebGL Canvas */}
            <div
              style={{
                position: 'relative',
                flex: 1,
                width: '100%',
                minHeight: 260,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Suspense
                fallback={
                  <div
                    className="font-mono-label"
                    style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}
                  >
                    INITIALIZING 3D SCENE...
                  </div>
                }
              >
                <GlacierSphere />
              </Suspense>
            </div>

            {/* Bottom HUD markers */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                position: 'relative',
                zIndex: 2,
                fontFamily: 'var(--font-mono)',
                fontSize: '0.66rem',
                letterSpacing: '0.14em',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                borderTop: '1px solid var(--border-hairline)',
                paddingTop: '0.75rem',
              }}
            >
              <span>{`{ } BUILD / 01`}</span>
              <span style={{ color: 'var(--accent-crimson)' }}>01 — INTERACTIVE CORE</span>
            </div>
          </div>
        </div>

        {/* Scroll Cue Footer Strip */}
        <div
          style={{
            marginTop: 'clamp(2.25rem, 4vw, 3.25rem)',
            paddingTop: '1rem',
            borderTop: '1px solid var(--border-hairline)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <a
            href="#about"
            className="font-mono-label"
            style={{
              fontSize: '0.7rem',
              color: 'var(--text-secondary)',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
            }}
          >
            SCROLL TO EXPLORE <ArrowDown size={13} color="var(--accent-crimson)" />
          </a>
          <span
            className="font-mono-label"
            style={{ fontSize: '0.7rem', color: 'var(--accent-ice)' }}
          >
            PT—001
          </span>
        </div>
      </div>
    </section>
  )
}
