import { Cloud, Code2, Cpu, Network } from 'lucide-react'

const STACK_NODES = [
  {
    index: '01 · CLIENT LAYER',
    title: 'Application Interface',
    detail: 'React, Vite, Android XML, Zoho SalesIQ',
    Icon: Code2,
  },
  {
    index: '02 · INTELLIGENCE & API',
    title: 'Backend & AI Orchestration',
    detail: 'Spring Boot, Node.js, OpenRouter, Sightengine',
    Icon: Cpu,
  },
  {
    index: '03 · INFRASTRUCTURE',
    title: 'Cloud, Data & Ledger',
    detail: 'MySQL, MongoDB, Oracle OCI, Solidity SHA-256',
    Icon: Cloud,
  },
]

export default function Systems() {
  return (
    <section aria-labelledby="systems-heading" className="spatial-section">
      <div className="spatial-container">
        <div className="systems-spatial-grid reveal-block">
          {/* Left Narrative */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <div>
              <span className="section-pill">
                <Network size={12} /> System Architecture
              </span>
              <h2 id="systems-heading" className="section-heading">
                End-to-End Engineering.
              </h2>
            </div>

            <p style={{ margin: 0, fontSize: '0.98rem', lineHeight: 1.75, color: 'var(--text-secondary)' }}>
              Beyond UI polish, I design the full data path: clean RESTful API contracts, relational
              and document schemas, cloud hosting pipelines, and cryptographic verification workflows
              that keep systems fast and verifiable.
            </p>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                gap: '0.85rem',
                marginTop: '0.25rem',
              }}
            >
              <div className="glass-panel" style={{ padding: '1rem 1.15rem' }}>
                <div className="font-mono-code" style={{ fontSize: '0.7rem', color: 'var(--cyan)' }}>
                  CLOUD &amp; DEPLOYMENT
                </div>
                <div style={{ marginTop: '0.4rem', fontSize: '0.9rem', color: 'var(--text-primary)', lineHeight: 1.55 }}>
                  Oracle Cloud (OCI), Vercel, Render, Firebase, Solidity
                </div>
              </div>

              <div className="glass-panel" style={{ padding: '1rem 1.15rem' }}>
                <div
                  className="font-mono-code"
                  style={{ fontSize: '0.7rem', color: 'var(--indigo-bright)' }}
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
            className="glass-panel"
            style={{
              padding: '1.45rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.1rem',
              background:
                'radial-gradient(circle at 85% 15%, rgba(34,211,238,0.12), rgba(16,20,32,0.85) 65%)',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid var(--border-subtle)',
                paddingBottom: '0.75rem',
              }}
            >
              <span className="font-mono-code" style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                SYSTEM PIPELINE
              </span>
              <span
                className="font-mono-code"
                style={{
                  fontSize: '0.68rem',
                  color: '#10b981',
                  padding: '0.22rem 0.6rem',
                  borderRadius: '999px',
                  background: 'rgba(16,185,129,0.12)',
                  border: '1px solid rgba(16,185,129,0.32)',
                }}
              >
                ACTIVE ARCHITECTURE
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {STACK_NODES.map(({ index, title, detail, Icon }, i) => (
                <div key={index} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '0.95rem 1.05rem',
                      borderRadius: '14px',
                      background: 'rgba(248, 250, 252, 0.035)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div
                      style={{
                        width: 42,
                        height: 42,
                        borderRadius: '12px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px solid rgba(129,140,248,0.45)',
                        background: 'rgba(99,102,241,0.14)',
                        flexShrink: 0,
                      }}
                    >
                      <Icon size={19} color="var(--cyan)" />
                    </div>

                    <div style={{ minWidth: 0 }}>
                      <div className="font-mono-code" style={{ fontSize: '0.68rem', color: 'var(--cyan)' }}>
                        {index}
                      </div>
                      <div
                        className="font-display"
                        style={{
                          fontSize: '1.02rem',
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
                        width: 2,
                        height: 14,
                        marginLeft: '1.95rem',
                        borderRadius: 999,
                        background: 'linear-gradient(180deg, var(--indigo-bright), var(--cyan))',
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
