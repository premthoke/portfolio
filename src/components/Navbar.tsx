import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { NAV_ITEMS } from '../data/portfolio'

export default function Navbar() {
  const [activeId, setActiveId] = useState<string>('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const sections = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter(
      (el): el is HTMLElement => el !== null
    )
    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.05, 0.25, 0.5] }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <>
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 60,
          backgroundColor: 'rgba(23, 19, 19, 0.94)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--border-hairline)',
        }}
      >
        <div
          className="dossier-container"
          style={{
            height: '68px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          {/* Brand */}
          <a
            href="#home"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.65rem',
              textDecoration: 'none',
              color: 'var(--text-primary)',
              flexShrink: 0,
            }}
          >
            <span
              style={{
                width: 30,
                height: 30,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '1px solid var(--border-strong)',
                background: 'var(--bg-card)',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                fontSize: '0.8rem',
                letterSpacing: '0.04em',
              }}
            >
              P<span style={{ color: 'var(--accent-crimson)' }}>T</span>
            </span>
            <span
              className="font-display"
              style={{
                fontWeight: 700,
                fontSize: '0.96rem',
                letterSpacing: '0.06em',
                whiteSpace: 'nowrap',
              }}
            >
              PREM THOKE<span style={{ color: 'var(--accent-crimson)' }}>.</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  style={{
                    position: 'relative',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    paddingBlock: '0.35rem',
                    textDecoration: 'none',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.72rem',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                    transition: 'color 0.2s ease',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <span style={{ color: isActive ? 'var(--accent-crimson)' : 'var(--accent-ice)' }}>
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        left: 0,
                        right: 0,
                        bottom: -2,
                        height: 2,
                        background: 'var(--accent-crimson)',
                      }}
                    />
                  )}
                </a>
              )
            })}
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <a
              href="#contact"
              className="btn-outline hidden sm:inline-flex"
              style={{ padding: '0.52rem 0.95rem', fontSize: '0.7rem', whiteSpace: 'nowrap' }}
            >
              Let&apos;s talk <ArrowUpRight size={13} />
            </a>

            <button
              type="button"
              className="inline-flex lg:hidden items-center justify-center"
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMenuOpen((o) => !o)}
              style={{
                width: 40,
                height: 40,
                background: 'var(--bg-card)',
                border: '1px solid var(--border-strong)',
                color: 'var(--text-primary)',
                cursor: 'pointer',
              }}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Solid opaque mobile drawer rendered outside <header> so backdrop-filter does not clip fixed height */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          style={{
            position: 'fixed',
            top: '68px',
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 59,
            backgroundColor: '#171313',
            borderTop: '1px solid var(--border-hairline)',
            padding: '1.5rem 1.5rem 2.25rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            overflowY: 'auto',
          }}
        >
          <nav aria-label="Mobile navigation" style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.9rem 0.75rem',
                    borderBottom: '1px solid var(--border-hairline)',
                    textDecoration: 'none',
                    color: isActive ? '#ffffff' : 'var(--text-secondary)',
                    backgroundColor: isActive ? 'rgba(224,72,86,0.12)' : 'transparent',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.9rem' }}>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.78rem',
                        color: 'var(--accent-crimson)',
                      }}
                    >
                      {item.num}
                    </span>
                    <span
                      className="font-condensed"
                      style={{ fontSize: '1.3rem', fontWeight: 700, textTransform: 'uppercase' }}
                    >
                      {item.label}
                    </span>
                  </span>
                  <ArrowUpRight size={16} color="var(--accent-ice)" />
                </a>
              )
            })}
          </nav>

          <div style={{ paddingTop: '1.5rem' }}>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="btn-crimson"
              style={{ width: '100%' }}
            >
              Let&apos;s talk <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      )}
    </>
  )
}
