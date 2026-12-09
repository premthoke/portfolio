import { ArrowUp, RotateCcw } from 'lucide-react'
import { SOCIAL_LINKS } from '../data/portfolio'

interface FooterProps {
  onReplayIntro: () => void
}

export default function Footer({ onReplayIntro }: FooterProps) {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--border-subtle)',
        background: 'rgba(7, 8, 13, 0.92)',
        paddingBlock: '2.5rem',
      }}
    >
      <div
        className="spatial-container"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1.75rem',
        }}
      >
        {/* Top Row */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.25rem',
          }}
        >
          <div>
            <a
              href="#home"
              className="font-display"
              style={{
                color: 'var(--text-primary)',
                textDecoration: 'none',
                fontWeight: 800,
                fontSize: '1.25rem',
              }}
            >
              prem<span style={{ color: 'var(--cyan)' }}>.</span>dev
            </a>
            <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
              Full-Stack Engineering · AI Systems · Mumbai &amp; Nashik
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem' }}>
            <button
              type="button"
              onClick={onReplayIntro}
              className="btn-glass font-mono-code"
              style={{ padding: '0.52rem 0.95rem', fontSize: '0.72rem' }}
            >
              <RotateCcw size={13} color="var(--cyan)" /> REPLAY INTRO
            </button>

            <a
              href="#home"
              aria-label="Back to top"
              className="btn-glass"
              style={{ padding: '0.52rem 0.85rem', fontSize: '0.78rem' }}
            >
              <ArrowUp size={14} color="var(--indigo-bright)" /> Top
            </a>
          </div>
        </div>

        {/* Bottom Row */}
        <div
          style={{
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: '1.25rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem 1.25rem' }}>
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.kind === 'email' ? undefined : '_blank'}
                rel={link.kind === 'email' ? undefined : 'noreferrer'}
                className="font-mono-code"
                style={{
                  fontSize: '0.74rem',
                  color: 'var(--text-secondary)',
                  textDecoration: 'none',
                }}
              >
                {link.label}
              </a>
            ))}
          </div>

          <span className="font-mono-code" style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} Prem Dipak Thoke
          </span>
        </div>
      </div>
    </footer>
  )
}
