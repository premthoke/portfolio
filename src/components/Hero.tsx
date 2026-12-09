import { Suspense, lazy } from 'react'
import { ArrowDown, ArrowRight, Download } from 'lucide-react'
import { CONTACT_INFO } from '../data/portfolio'

const NeuralCore3D = lazy(() => import('./NeuralCore3D'))

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        paddingTop: 'clamp(2.5rem, 6vw, 4.75rem)',
        paddingBottom: 'clamp(2.5rem, 5vw, 4.25rem)',
        position: 'relative',
      }}
    >
      <div className="spatial-container">
        <div className="hero-spatial-grid">
          {/* Left Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem' }}>
              <span className="section-pill">
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    background: '#10b981',
                    boxShadow: '0 0 10px #10b981',
                    display: 'inline-block',
                  }}
                />
                Open to Internships &amp; SDE Roles
              </span>
            </div>

            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(2.65rem, 6.2vw, 4.85rem)',
                fontWeight: 800,
                lineHeight: 0.98,
                letterSpacing: '-0.03em',
                margin: 0,
                color: 'var(--text-primary)',
              }}
            >
              Prem Dipak{' '}
              <span className="text-gradient-spatial" style={{ display: 'inline-block' }}>
                Thoke.
              </span>
            </h1>

            <p
              style={{
                margin: 0,
                fontSize: 'clamp(1.02rem, 1.45vw, 1.16rem)',
                lineHeight: 1.7,
                color: 'var(--text-secondary)',
                maxWidth: '54ch',
              }}
            >
              Electronics &amp; Computer Science undergraduate engineering{' '}
              <strong style={{ color: 'var(--text-primary)' }}>Java Full-Stack</strong> APIs,{' '}
              <strong style={{ color: 'var(--text-primary)' }}>MERN</strong> web apps,{' '}
              <strong style={{ color: 'var(--cyan)' }}>Generative AI</strong> tools, and{' '}
              <strong style={{ color: 'var(--indigo-bright)' }}>Blockchain</strong> verification systems.
            </p>

            {/* Quick Metric Strip */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: '0.75rem',
                maxWidth: '520px',
              }}
            >
              {[
                { value: '2', label: 'Tech Internships' },
                { value: '4+', label: 'Shipped Systems' },
                { value: '4', label: 'Cloud & AI Certs' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="glass-panel"
                  style={{ padding: '0.85rem 0.95rem', borderRadius: '14px' }}
                >
                  <div
                    className="font-display"
                    style={{ fontSize: '1.45rem', fontWeight: 800, color: 'var(--cyan)' }}
                  >
                    {stat.value}
                  </div>
                  <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', paddingTop: '0.25rem' }}>
              <a href="#projects" className="btn-spatial">
                Explore Projects <ArrowRight size={15} />
              </a>
              <a
                href={CONTACT_INFO.resumePath}
                download="Prem_Dipak_Thoke_Resume.pdf"
                className="btn-glass"
              >
                Download Résumé <Download size={15} />
              </a>
            </div>
          </div>

          {/* Right 3D Spatial Stage */}
          <div
            className="glass-panel"
            style={{
              position: 'relative',
              padding: '1.2rem',
              minHeight: '360px',
              height: 'clamp(350px, 44vw, 480px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              overflow: 'hidden',
              background:
                'radial-gradient(circle at 50% 48%, rgba(99,102,241,0.16) 0%, rgba(11,14,24,0.92) 72%)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                color: 'var(--text-muted)',
                position: 'relative',
                zIndex: 2,
              }}
            >
              <span style={{ color: 'var(--cyan)' }}>THREE.JS · NEURAL CORE</span>
              <span>VIT MUMBAI · B.TECH ECS</span>
            </div>

            <div
              style={{
                flex: 1,
                width: '100%',
                minHeight: 270,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
              }}
            >
              <Suspense
                fallback={
                  <div className="font-mono-code" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Loading 3D Core...
                  </div>
                }
              >
                <NeuralCore3D />
              </Suspense>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                color: 'var(--text-muted)',
                borderTop: '1px solid var(--border-subtle)',
                paddingTop: '0.75rem',
                position: 'relative',
                zIndex: 2,
              }}
            >
              <span>MOVE CURSOR TO ORBIT</span>
              <span style={{ color: 'var(--indigo-bright)' }}>INDIGO · CYAN ENGINE</span>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div
          style={{
            marginTop: 'clamp(2.25rem, 4vw, 3.25rem)',
            paddingTop: '1rem',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <a
            href="#about"
            className="font-mono-code"
            style={{
              fontSize: '0.74rem',
              color: 'var(--text-secondary)',
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            Scroll to explore <ArrowDown size={14} color="var(--cyan)" />
          </a>

          <span className="font-mono-code" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
            Press <kbd style={{ color: 'var(--cyan)' }}>Ctrl/⌘ + K</kbd> for quick jump
          </span>
        </div>
      </div>
    </section>
  )
}
