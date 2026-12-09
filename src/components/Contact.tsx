import { ArrowUpRight, Download, Mail, Phone } from 'lucide-react'
import { CONTACT_INFO, SOCIAL_LINKS } from '../data/portfolio'

export default function Contact() {
  return (
    <section id="contact" className="dossier-section">
      <div className="dossier-container">
        <div
          className="dossier-card reveal-block"
          style={{
            padding: 'clamp(1.65rem, 4vw, 3rem)',
            background:
              'linear-gradient(135deg, rgba(35,29,29,0.96) 0%, rgba(23,19,19,0.98) 100%)',
          }}
        >
          {/* Header */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              borderBottom: '1px solid var(--border-hairline)',
              paddingBottom: '1.15rem',
            }}
          >
            <div className="section-eyebrow">07 / OPEN CHANNEL</div>
            <span
              className="font-mono-label"
              style={{ fontSize: '0.68rem', color: 'var(--accent-ice)' }}
            >
              AVAILABLE FOR INTERNSHIPS &amp; SOFTWARE ROLES
            </span>
          </div>

          <div
            style={{
              marginTop: '1.85rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '2.25rem',
              alignItems: 'start',
            }}
          >
            {/* Left Direct Contact & Resume */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <h2
                className="font-display"
                style={{
                  margin: 0,
                  fontSize: 'clamp(2.2rem, 4.5vw, 3.35rem)',
                  fontWeight: 700,
                  lineHeight: 1.02,
                  color: 'var(--text-primary)',
                }}
              >
                LET&apos;S CREATE{' '}
                <span style={{ color: 'var(--accent-crimson)' }}>SOMETHING.</span>
              </h2>

              <p style={{ margin: 0, fontSize: '0.96rem', lineHeight: 1.7, color: 'var(--text-secondary)' }}>
                Looking for a Java Full-Stack or MERN developer, or collaborating on AI &amp; web
                products? Reach out directly or download my résumé.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    color: 'var(--text-primary)',
                    textDecoration: 'none',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.86rem',
                  }}
                >
                  <Mail size={16} color="var(--accent-crimson)" />
                  {CONTACT_INFO.email}
                </a>

                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    color: 'var(--text-secondary)',
                    textDecoration: 'none',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.84rem',
                  }}
                >
                  <Phone size={15} color="var(--accent-ice)" />
                  {CONTACT_INFO.phone}
                </a>
              </div>

              <div style={{ paddingTop: '0.35rem' }}>
                <a
                  href={CONTACT_INFO.resumePath}
                  download="Prem_Dipak_Thoke_Resume.pdf"
                  className="btn-crimson"
                >
                  Download résumé <Download size={14} />
                </a>
              </div>
            </div>

            {/* Right Social Grid */}
            <div>
              <div
                className="font-mono-label"
                style={{ fontSize: '0.68rem', color: 'var(--text-muted)', marginBottom: '0.85rem' }}
              >
                SOCIAL &amp; DEVELOPER PROFILES
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                  gap: '0.75rem',
                }}
              >
                {SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.kind === 'email' ? undefined : '_blank'}
                    rel={item.kind === 'email' ? undefined : 'noreferrer'}
                    className="dossier-card"
                    style={{
                      padding: '0.95rem 1.05rem',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div
                        className="font-mono-label"
                        style={{ fontSize: '0.68rem', color: 'var(--text-primary)', fontWeight: 600 }}
                      >
                        {item.label}
                      </div>
                      <div
                        style={{
                          marginTop: '0.2rem',
                          fontSize: '0.76rem',
                          color: 'var(--text-muted)',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {item.handle}
                      </div>
                    </div>

                    <ArrowUpRight size={15} color="var(--accent-crimson)" style={{ flexShrink: 0 }} />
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
