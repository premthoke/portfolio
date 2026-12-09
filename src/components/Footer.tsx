import { ArrowRight, ArrowUp } from 'lucide-react'
import { SOCIAL_LINKS } from '../data/portfolio'

interface FooterProps {
  onReplayIntro: () => void
}

export default function Footer({ onReplayIntro }: FooterProps) {
  return (
    <>
      {/* Closing / Outro Section */}
      <section
        aria-label="Closing statement"
        className="dossier-section"
        style={{ textAlign: 'center', paddingBlock: 'clamp(4.5rem, 8vw, 6.5rem)' }}
      >
        <div
          className="dossier-container reveal-block"
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.35rem' }}
        >
          <span
            className="font-mono-label"
            style={{ fontSize: '0.72rem', color: 'var(--accent-ice)' }}
          >
            PT / 008 · THANK YOU FOR EXPLORING
          </span>

          <h2
            className="font-display"
            style={{
              margin: 0,
              fontSize: 'clamp(2.8rem, 7.5vw, 5.5rem)',
              fontWeight: 700,
              lineHeight: 0.96,
              color: 'var(--text-primary)',
            }}
          >
            PREM{' '}
            <span style={{ color: 'var(--accent-ice)' }}>THOKE.</span>
          </h2>

          <p
            className="font-condensed"
            style={{
              margin: 0,
              fontSize: 'clamp(1.1rem, 2vw, 1.45rem)',
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: 'var(--text-secondary)',
            }}
          >
            LET&apos;S BUILD SOMETHING MEANINGFUL.
          </p>

          {/* Inline social row */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.65rem 1.25rem',
              marginTop: '0.4rem',
            }}
          >
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.kind === 'email' ? undefined : '_blank'}
                rel={link.kind === 'email' ? undefined : 'noreferrer'}
                className="font-mono-label"
                style={{
                  fontSize: '0.7rem',
                  color: 'var(--text-secondary)',
                  textDecoration: 'none',
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Circular Back to top button */}
          <a
            href="#home"
            aria-label="Back to top"
            style={{
              marginTop: '0.75rem',
              width: 66,
              height: 66,
              borderRadius: '50%',
              border: '1px solid var(--border-strong)',
              background: 'var(--bg-card)',
              display: 'inline-flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.15rem',
              textDecoration: 'none',
              color: 'var(--text-primary)',
              fontFamily: 'var(--font-display)',
              fontSize: '0.85rem',
              fontWeight: 700,
            }}
          >
            <ArrowUp size={13} color="var(--accent-crimson)" />
            <span>
              PT<span style={{ color: 'var(--accent-crimson)' }}>.</span>
            </span>
          </a>
        </div>
      </section>

      {/* Bottom Footer Bar */}
      <footer
        style={{
          borderTop: '1px solid var(--border-hairline)',
          background: '#120e0e',
          paddingBlock: '1.35rem',
        }}
      >
        <div
          className="dossier-container"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <a
            href="#home"
            className="font-display"
            style={{
              color: 'var(--text-primary)',
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: '0.92rem',
              letterSpacing: '0.06em',
            }}
          >
            PT · PREM THOKE<span style={{ color: 'var(--accent-crimson)' }}>.</span>
          </a>

          <span
            className="font-mono-label"
            style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}
          >
            DESIGNED &amp; BUILT WITH INTENTION
          </span>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={onReplayIntro}
              className="font-mono-label"
              style={{
                background: 'transparent',
                border: '1px solid var(--border-strong)',
                color: 'var(--text-primary)',
                padding: '0.42rem 0.78rem',
                fontSize: '0.68rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                cursor: 'pointer',
              }}
            >
              REPLAY INTRO <ArrowRight size={12} color="var(--accent-crimson)" />
            </button>

            <span
              className="font-mono-label"
              style={{ fontSize: '0.68rem', color: 'var(--text-secondary)' }}
            >
              © {new Date().getFullYear()} Prem Dipak Thoke
            </span>
          </div>
        </div>
      </footer>
    </>
  )
}
