import { useEffect, useState } from 'react'
import { Check, Command, Copy, Download, ExternalLink, RotateCcw, Search, X } from 'lucide-react'
import { CONTACT_INFO, NAV_ITEMS, SOCIAL_LINKS } from '../data/portfolio'

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  onReplayIntro: () => void
}

export default function CommandPalette({ open, onClose, onReplayIntro }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const q = query.trim().toLowerCase()
  const filteredNav = NAV_ITEMS.filter((item) => item.label.toLowerCase().includes(q))
  const filteredSocial = SOCIAL_LINKS.filter((item) => item.label.toLowerCase().includes(q))

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${CONTACT_INFO.email}`
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 110,
        background: 'rgba(7, 8, 13, 0.78)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: 'min(14vh, 6rem) 1rem 1rem',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '540px',
          borderRadius: '18px',
          background: '#0e111a',
          border: '1px solid rgba(129, 140, 248, 0.35)',
          boxShadow: '0 24px 80px rgba(0,0,0,0.65), 0 0 40px rgba(99,102,241,0.16)',
          overflow: 'hidden',
        }}
      >
        {/* Search Input */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.9rem 1.1rem',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <Search size={16} color="var(--cyan)" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, copy email, or open profile..."
            aria-label="Search commands"
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: 'var(--text-primary)',
              fontSize: '0.92rem',
              fontFamily: 'var(--font-sans)',
            }}
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '8px',
              color: 'var(--text-muted)',
              padding: '0.3rem',
              display: 'inline-flex',
              cursor: 'pointer',
            }}
          >
            <X size={15} />
          </button>
        </div>

        {/* Results */}
        <div style={{ maxHeight: '360px', overflowY: 'auto', padding: '0.75rem' }}>
          <div
            className="font-mono-code"
            style={{ fontSize: '0.66rem', color: 'var(--text-muted)', padding: '0.25rem 0.5rem' }}
          >
            QUICK ACTIONS
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem', marginBottom: '0.75rem' }}>
            <button
              type="button"
              onClick={handleCopyEmail}
              style={{
                width: '100%',
                textAlign: 'left',
                padding: '0.6rem 0.75rem',
                borderRadius: '10px',
                border: 'none',
                background: 'transparent',
                color: 'var(--text-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
                fontSize: '0.88rem',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
                {copied ? <Check size={15} color="#10b981" /> : <Copy size={15} color="var(--cyan)" />}
                {copied ? 'Copied premthoke02@gmail.com!' : 'Copy email (premthoke02@gmail.com)'}
              </span>
              <span className="font-mono-code" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                ACTION
              </span>
            </button>

            <a
              href={CONTACT_INFO.resumePath}
              download="Prem_Dipak_Thoke_Resume.pdf"
              onClick={onClose}
              style={{
                padding: '0.6rem 0.75rem',
                borderRadius: '10px',
                color: 'var(--text-primary)',
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.88rem',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
                <Download size={15} color="var(--indigo-bright)" />
                Download Résumé (PDF)
              </span>
              <span className="font-mono-code" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                PDF
              </span>
            </a>

            <button
              type="button"
              onClick={() => {
                onClose()
                onReplayIntro()
              }}
              style={{
                width: '100%',
                textAlign: 'left',
                padding: '0.6rem 0.75rem',
                borderRadius: '10px',
                border: 'none',
                background: 'transparent',
                color: 'var(--text-primary)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
                fontSize: '0.88rem',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
                <RotateCcw size={15} color="var(--cyan)" />
                Replay 3D Intro Screen
              </span>
              <span className="font-mono-code" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                GSAP
              </span>
            </button>
          </div>

          {filteredNav.length > 0 && (
            <>
              <div
                className="font-mono-code"
                style={{ fontSize: '0.66rem', color: 'var(--text-muted)', padding: '0.25rem 0.5rem' }}
              >
                SECTIONS
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem', marginBottom: '0.75rem' }}>
                {filteredNav.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={onClose}
                    style={{
                      padding: '0.58rem 0.75rem',
                      borderRadius: '10px',
                      color: 'var(--text-secondary)',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '0.88rem',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}>
                      <Command size={14} color="var(--indigo-bright)" />
                      {item.label}
                    </span>
                    <span className="font-mono-code" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      #{item.id}
                    </span>
                  </a>
                ))}
              </div>
            </>
          )}

          {filteredSocial.length > 0 && (
            <>
              <div
                className="font-mono-code"
                style={{ fontSize: '0.66rem', color: 'var(--text-muted)', padding: '0.25rem 0.5rem' }}
              >
                PROFILES
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                {filteredSocial.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.kind === 'email' ? undefined : '_blank'}
                    rel={item.kind === 'email' ? undefined : 'noreferrer'}
                    onClick={onClose}
                    style={{
                      padding: '0.58rem 0.75rem',
                      borderRadius: '10px',
                      color: 'var(--text-secondary)',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '0.88rem',
                    }}
                  >
                    <span>{item.label}</span>
                    <span
                      className="font-mono-code"
                      style={{
                        fontSize: '0.7rem',
                        color: 'var(--cyan)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                      }}
                    >
                      {item.handle} <ExternalLink size={12} />
                    </span>
                  </a>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
