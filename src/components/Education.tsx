import { CERTIFICATIONS, EDUCATION } from '../data/portfolio'

export default function Education() {
  return (
    <section id="education" className="dossier-section">
      <div className="dossier-container">
        <div className="reveal-block">
          <div className="section-eyebrow">06 / PREM THOKE</div>
          <h2 className="section-heading">EDUCATION &amp; CONTINUING STUDY.</h2>
          <p className="section-sub">
            Formal engineering credentials paired with cloud and generative AI certifications.
          </p>
        </div>

        <div
          className="reveal-block"
          style={{
            marginTop: '2.5rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
            alignItems: 'start',
          }}
        >
          {/* Left Column: Academic Degrees */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div
              className="font-mono-label"
              style={{ fontSize: '0.7rem', color: 'var(--accent-ice)' }}
            >
              ACADEMIC BACKGROUND
            </div>

            {EDUCATION.map((edu) => (
              <article
                key={edu.degree}
                className="dossier-card"
                style={{ padding: '1.45rem 1.55rem', display: 'flex', flexDirection: 'column', gap: '0.55rem' }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                  }}
                >
                  <span
                    className="font-mono-label"
                    style={{ fontSize: '0.7rem', color: 'var(--accent-crimson)', fontWeight: 700 }}
                  >
                    {edu.period}
                  </span>
                  <span
                    className="font-mono-label"
                    style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}
                  >
                    {edu.location}
                  </span>
                </div>

                <h3
                  className="font-slab"
                  style={{ margin: 0, fontSize: '1.16rem', fontWeight: 700, color: 'var(--text-primary)' }}
                >
                  {edu.degree}
                </h3>

                <div style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--accent-ice)' }}>
                  {edu.institution}
                </div>

                <p style={{ margin: '0.25rem 0 0', fontSize: '0.88rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                  {edu.coursework}
                </p>
              </article>
            ))}
          </div>

          {/* Right Column: Certifications */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div
              className="font-mono-label"
              style={{ fontSize: '0.7rem', color: 'var(--accent-ice)' }}
            >
              CERTIFICATIONS &amp; TRAINING
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {CERTIFICATIONS.map((cert) => (
                <article
                  key={cert.index}
                  className="dossier-card"
                  style={{
                    padding: '1.15rem 1.3rem',
                    display: 'flex',
                    alignItems: 'flex-start',
                    justifyContent: 'space-between',
                    gap: '1rem',
                  }}
                >
                  <div style={{ display: 'flex', gap: '0.9rem', alignItems: 'flex-start' }}>
                    <span
                      className="font-mono-label"
                      style={{
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        color: 'var(--accent-crimson)',
                        paddingTop: '0.15rem',
                      }}
                    >
                      {cert.index}
                    </span>
                    <div>
                      <h3
                        className="font-slab"
                        style={{
                          margin: 0,
                          fontSize: '0.98rem',
                          fontWeight: 600,
                          lineHeight: 1.4,
                          color: 'var(--text-primary)',
                        }}
                      >
                        {cert.title}
                      </h3>
                      <div style={{ marginTop: '0.28rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                        {cert.issuer}
                      </div>
                    </div>
                  </div>

                  <span className="tag-chip" style={{ flexShrink: 0, color: 'var(--accent-ice)' }}>
                    {cert.badge}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
