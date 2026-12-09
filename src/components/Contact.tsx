import { useState } from 'react'
import { ArrowUpRight, Check, Copy, Download, Mail, Phone, Send } from 'lucide-react'
import { CONTACT_INFO, SOCIAL_LINKS } from '../data/portfolio'

export default function Contact() {
  const [copied, setCopied] = useState(false)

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
    <section id="contact" className="spatial-section">
      <div className="spatial-container">
        <div
          className="glass-panel reveal-block"
          style={{
            padding: 'clamp(1.75rem, 4vw, 3.25rem)',
            background:
              'radial-gradient(circle at 90% 15%, rgba(99,102,241,0.18), transparent 45%), radial-gradient(circle at 10% 85%, rgba(34,211,238,0.12), transparent 45%), rgba(16,20,32,0.82)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              borderBottom: '1px solid var(--border-subtle)',
              paddingBottom: '1.15rem',
            }}
          >
            <span className="section-pill">
              <Send size={12} /> Get in Touch
            </span>
            <span className="font-mono-code" style={{ fontSize: '0.72rem', color: 'var(--cyan)' }}>
              OPEN TO INTERNSHIPS &amp; SOFTWARE ROLES
            </span>
          </div>

          <div
            style={{
              marginTop: '2rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '2.25rem',
              alignItems: 'start',
            }}
          >
            {/* Left Direct Contact */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <h2
                className="font-display"
                style={{
                  margin: 0,
                  fontSize: 'clamp(2.1rem, 4.2vw, 3.1rem)',
                  fontWeight: 800,
                  lineHeight: 1.04,
                  color: 'var(--text-primary)',
                }}
              >
                Let&apos;s build something{' '}
                <span className="text-gradient-spatial">remarkable.</span>
              </h2>

              <p style={{ margin: 0, fontSize: '0.96rem', lineHeight: 1.7, color: 'var(--text-secondary)' }}>
                Looking for a Java Full-Stack or MERN engineer, or collaborating on AI-powered web
                products? Reach out directly or grab my résumé.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem' }}>
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="font-mono-code"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.55rem',
                      color: 'var(--text-primary)',
                      textDecoration: 'none',
                      fontSize: '0.86rem',
                    }}
                  >
                    <Mail size={16} color="var(--cyan)" />
                    {CONTACT_INFO.email}
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="tech-pill"
                    style={{ cursor: 'pointer', color: copied ? '#10b981' : 'var(--cyan)' }}
                  >
                    {copied ? <Check size={12} /> : <Copy size={12} />}
                    <span style={{ marginLeft: '0.35rem' }}>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="font-mono-code"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    color: 'var(--text-secondary)',
                    textDecoration: 'none',
                    fontSize: '0.84rem',
                  }}
                >
                  <Phone size={15} color="var(--indigo-bright)" />
                  {CONTACT_INFO.phone}
                </a>
              </div>

              <div style={{ paddingTop: '0.25rem' }}>
                <a
                  href={CONTACT_INFO.resumePath}
                  download="Prem_Dipak_Thoke_Resume.pdf"
                  className="btn-spatial"
                >
                  Download Résumé <Download size={15} />
                </a>
              </div>
            </div>

            {/* Right Social Grid */}
            <div>
              <div
                className="font-mono-code"
                style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.85rem' }}
              >
                SOCIAL &amp; DEVELOPER CHANNELS
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
                  gap: '0.75rem',
                }}
              >
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.kind === 'email' ? undefined : '_blank'}
                    rel={item.kind === 'email' ? undefined : 'noreferrer'}
                    className="glass-panel"
                    style={{
                      padding: '0.95rem 1.05rem',
                      borderRadius: '14px',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                        {item.label}
                      </div>
                      <div
                        className="font-mono-code"
                        style={{
                          marginTop: '0.2rem',
                          fontSize: '0.72rem',
                          color: 'var(--text-muted)',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {item.handle}
                      </div>
                    </div>

                    <ArrowUpRight size={15} color="var(--cyan)" style={{ flexShrink: 0 }} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
