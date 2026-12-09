import { Cloud, Code2, Cpu } from 'lucide-react'

const STACK_NODES = [
  {
    index: '01 / INTERFACE',
    title: 'APPLICATION',
    detail: 'React, Vite, Android XML, Zoho SalesIQ',
    Icon: Code2,
  },
  {
    index: '02 / INTELLIGENCE',
    title: 'API & AI LAYER',
    detail: 'Spring Boot, Node.js, OpenRouter, Sightengine',
    Icon: Cpu,
  },
  {
    index: '03 / PERSISTENCE',
    title: 'CLOUD & LEDGER',
    detail: 'MySQL, MongoDB, OCI, Solidity SHA-256',
    Icon: Cloud,
  },
]

export default function Systems() {
  return (
    <section aria-labelledby="systems-heading" className="dossier-section">
      <div className="dossier-container">
        <div className="systems-grid reveal-block">
          {/* Left Narrative */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <div className="section-eyebrow">05 / SYSTEMS &amp; ARCHITECTURE</div>
            <h2 id="systems-heading" className="section-heading">
              BEYOND APPLICATIONS.
            </h2>

            <p style={{ margin: 0, fontSize: '0.98rem', lineHeight: 1.75, color: 'var(--text-secondary)' }}>
              Great software doesn&apos;t stop at the UI. I design backend contracts, database
              schemas, cloud deployments, and verification workflows so applications remain
              dependable from the browser or mobile client down to persistence.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                gap: '0.85rem',
                marginTop: '0.35rem',
              }}
            >
              <div className="dossier-card" style={{ padding: '1rem 1.15rem' }}>
                <div
                  className="font-mono-label"
                  style={{ fontSize: '0.66rem', color: 'var(--accent-crimson)' }}
                >
                  PLATFORMS &amp; TOOLS
                </div>
                <div style={{ marginTop: '0.4rem', fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: 1.55 }}>
                  Oracle Cloud (OCI), Vercel, Render, Zoho CRM, Firebase, Solidity
                </div>
              </div>

              <div className="dossier-card" style={{ padding: '1rem 1.15rem' }}>
                <div
                  className="font-mono-label"
                  style={{ fontSize: '0.66rem', color: 'var(--accent-ice)' }}
                >
                  CURRENT FOCUS
                </div>
                <div style={{ marginTop: '0.4rem', fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: 1.55 }}>
                  Java Full-Stack, Spring Boot APIs, Generative AI &amp; System Design
                </div>
              </div>
            </div>
          </div>

          {/* Right Connected Architecture Diagram */}
          <div
            className="dossier-card"
            style={{
              padding: '1.45rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.15rem',
              background:
                'linear-gradient(180deg, rgba(35,29,29,0.96) 0%, rgba(23,19,19,0.98) 100%)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid var(--border-hairline)',
                paddingBottom: '0.75rem',
              }}
            >
              <span
                className="font-mono-label"
                style={{ fontSize: '0.68rem', color: 'var(--text-secondary)' }}
              >
                APPLICATION / INFRASTRUCTURE
              </span>
              <span
                className="font-mono-label"
                style={{
                  fontSize: '0.64rem',
                  color: 'var(--accent-ice)',
                  padding: '0.2rem 0.5rem',
                  border: '1px solid rgba(126,168,200,0.35)',
                }}
              >
                CONNECTED
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {STACK_NODES.map(({ index, title, detail, Icon }, i) => (
                <div key={index} style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '0.95rem 1.05rem',
                      background: 'rgba(242, 236, 228, 0.03)',
                      border: '1px solid var(--border-hairline)',
                    }}
                  >
                    <div
                      style={{
                        width: 40,
                        height: 40,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid rgba(224,72,86,0.4)',
                        background: 'rgba(224,72,86,0.1)',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={18} color="var(--accent-crimson)" />
                    </div>

                    <div style={{ minWidth: 0 }}>
                      <div
                        className="font-mono-label"
                        style={{ fontSize: '0.64rem', color: 'var(--accent-ice)' }}
                      >
                        {index}
                      </div>
                      <div
                        className="font-slab"
                        style={{
                          fontSize: '1rem',
                          fontWeight: 700,
                          color: 'var(--text-primary)',
                          marginTop: '0.15rem',
                        }}
                      >
                        {title}
                      </div>
                      <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                        {detail}
                      </div>
                    </div>
                  </div>

                  {i < STACK_NODES.length - 1 && (
                    <div
                      aria-hidden="true"
                      style={{
                        width: 1,
                        height: 16,
                        marginLeft: '1.95rem',
                        background: 'linear-gradient(180deg, var(--accent-crimson), var(--accent-ice))',
                      }}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
