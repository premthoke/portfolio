import { Award, GraduationCap } from 'lucide-react'
import { CERTIFICATIONS, EDUCATION } from '../data/portfolio'

export default function Education() {
  return (
    <section id="education" className="spatial-section">
      <div className="spatial-container">
        <div className="reveal-block">
          <span className="section-pill">
            <GraduationCap size={13} /> Education &amp; Credentials
          </span>
          <h2 className="section-heading">Academic Foundation &amp; Certifications.</h2>
          <p className="section-lead">
            Engineering coursework paired with Oracle Cloud Infrastructure, C-DAC, and IBM credentials.
          </p>
        </div>

        <div
          className="reveal-block"
          style={{
            marginTop: '2.25rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
            alignItems: 'start',
          }}
        >
          {/* Left: Degrees */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="font-mono-code" style={{ fontSize: '0.72rem', color: 'var(--cyan)' }}>
              DEGREES
            </div>

            {EDUCATION.map((edu) => (
              <article
                key={edu.degree}
                className="glass-panel"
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
                    className="font-mono-code"
                    style={{ fontSize: '0.72rem', color: 'var(--cyan)', fontWeight: 700 }}
                  >
                    {edu.period}
                  </span>
                  <span className="font-mono-code" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                    {edu.location}
                  </span>
                </div>

                <h3
                  className="font-display"
                  style={{ margin: 0, fontSize: '1.16rem', fontWeight: 700, color: 'var(--text-primary)' }}
                >
                  {edu.degree}
                </h3>

                <div style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--indigo-bright)' }}>
                  {edu.institution}
                </div>

                <p style={{ margin: '0.25rem 0 0', fontSize: '0.88rem', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                  {edu.coursework}
                </p>
              </article>
            ))}
          </div>

          {/* Right: Certifications */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div
              className="font-mono-code"
              style={{ fontSize: '0.72rem', color: 'var(--cyan)', display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
            >
              <Award size={14} /> CERTIFICATIONS
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              {CERTIFICATIONS.map((cert) => (
                <article
                  key={cert.index}
                  className="glass-panel"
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
                      className="font-mono-code"
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        color: 'var(--cyan)',
                        paddingTop: '0.15rem',
                      }}
                    >
                      {cert.index}
                    </span>
                    <div>
                      <h3
                        className="font-display"
                        style={{
                          margin: 0,
                          fontSize: '0.98rem',
                          fontWeight: 700,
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

                  <span
                    className="tech-pill"
                    style={{
                      flexShrink: 0,
                      color: 'var(--indigo-bright)',
                      borderColor: 'rgba(129,140,248,0.35)',
                    }}
                  >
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
