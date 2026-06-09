import { Link } from 'react-router-dom'
import './About.css'

const values = [
  {
    icon: '🎯',
    title: 'Customer-First',
    desc: 'Every product decision is guided by the real needs of Malaysian and Singaporean businesses — not trends.',
  },
  {
    icon: '💡',
    title: 'Innovation',
    desc: 'We continuously evolve our platform with biometric, cloud, and mobile technologies to stay ahead.',
  },
  {
    icon: '🤝',
    title: 'Partnership',
    desc: 'We build long-term relationships, not transactions. Your success is our ongoing commitment.',
  },
  {
    icon: '🔒',
    title: 'Integrity',
    desc: 'Transparent pricing, honest timelines, and reliable support — every time, without exception.',
  },
]

const milestones = [
  { year: '2003', event: 'Founded in Johor Bahru, Malaysia with a focus on payroll and attendance systems.' },
  { year: '2007', event: 'Expanded to Singapore and launched biometric fingerprint attendance solutions.' },
  { year: '2012', event: 'Introduced SmartPAL HRMS — the all-in-one HR and payroll platform.' },
  { year: '2016', event: 'Launched facial recognition access control systems for enterprise clients.' },
  { year: '2019', event: 'Released SmartGoGo — Malaysia\'s mobile-first HR self-service application.' },
  { year: '2022', event: 'Cloud-based HRMS deployment option available; 1,000+ clients milestone reached.' },
  { year: '2024', event: 'Expanded CCTV and IP camera solutions; launched visitor and dormitory management.' },
]

const teamStats = [
  { value: '20+', label: 'Years in Operation' },
  { value: '1,000+', label: 'Satisfied Clients' },
  { value: '2', label: 'Countries Served' },
  { value: '50+', label: 'Team Members' },
]

export default function About() {
  return (
    <div className="about" style={{ paddingTop: 'var(--navbar-height)' }}>
      {/* Page Header */}
      <section className="page-header">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-label">About Smart Touch Technology</div>
          <h1 className="section-title">20+ Years of Building Smarter Businesses</h1>
          <p className="section-subtitle">
            We are a Malaysian technology company dedicated to simplifying HR operations and securing workplaces through innovative, locally-built software and hardware solutions.
          </p>
        </div>
      </section>

      {/* Overview */}
      <section className="section about-overview">
        <div className="container">
          <div className="about-overview__grid">
            <div className="about-overview__content">
              <div className="section-label">Who We Are</div>
              <h2 className="section-title">Smart Touch Technology Sdn Bhd</h2>
              <p style={{ fontSize: '16px', lineHeight: '1.8', color: 'var(--text-body)', marginBottom: '20px' }}>
                Smart Touch Technology provides comprehensive HR automation, payroll processing, attendance tracking, biometric access control, visitor management, CCTV, and workforce management solutions for businesses across Malaysia and Singapore.
              </p>
              <p style={{ fontSize: '16px', lineHeight: '1.8', color: 'var(--text-muted)', marginBottom: '32px' }}>
                Founded in Johor Bahru, we have grown from a local payroll software house into a full-spectrum workforce technology company trusted by over 1,000 clients — from SMEs to large corporations with multi-location operations.
              </p>
              <ul className="check-list" style={{ marginBottom: '36px' }}>
                <li>Malaysian-owned and locally operated since 2003</li>
                <li>Full EPF, SOCSO, EIS, and PCB compliance built in</li>
                <li>Serving manufacturing, retail, logistics, hospitality, and more</li>
                <li>Dedicated bilingual support team (English &amp; Bahasa Malaysia)</li>
              </ul>
              <Link to="/contact" className="btn btn-primary">
                Get in Touch with Us
              </Link>
            </div>

            <div className="about-overview__visual">
              <div className="about-stats-card">
                {teamStats.map(s => (
                  <div key={s.label} className="about-stat">
                    <div className="about-stat__value">{s.value}</div>
                    <div className="about-stat__label">{s.label}</div>
                  </div>
                ))}
              </div>
              <div className="about-presence">
                <h4>Our Presence</h4>
                <div className="about-presence__flags">
                  <div className="about-presence__country">
                    <span className="about-presence__flag">🇲🇾</span>
                    <div>
                      <div className="about-presence__name">Malaysia</div>
                      <div className="about-presence__city">Headquarters in Johor Bahru</div>
                    </div>
                  </div>
                  <div className="about-presence__country">
                    <span className="about-presence__flag">🇸🇬</span>
                    <div>
                      <div className="about-presence__name">Singapore</div>
                      <div className="about-presence__city">Regional Partner Network</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="section about-mission" style={{ background: 'var(--bg-light)' }}>
        <div className="container">
          <div className="about-mission__grid">
            <div className="about-mission__card about-mission__card--mission">
              <div className="about-mission__icon">🎯</div>
              <h3>Our Mission</h3>
              <p>
                To empower businesses across Southeast Asia with intelligent, integrated workforce management and security technology — making HR operations more efficient, compliant, and human.
              </p>
            </div>
            <div className="about-mission__card about-mission__card--vision">
              <div className="about-mission__icon">🔭</div>
              <h3>Our Vision</h3>
              <p>
                To be the leading provider of HR automation and smart security solutions in Malaysia and Singapore, recognised for innovation, reliability, and exceptional customer outcomes.
              </p>
            </div>
            <div className="about-mission__card about-mission__card--positioning">
              <div className="about-mission__icon">⚡</div>
              <h3>Our Positioning</h3>
              <p>
                Building smarter workforces and safer operations through integrated HR automation, biometric access, mobile-first platforms, and smart infrastructure — all under one roof.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section about-values">
        <div className="container">
          <div className="text-center">
            <div className="section-label">What Drives Us</div>
            <h2 className="section-title">Our Core Values</h2>
            <p className="section-subtitle">
              These principles shape every product we build and every relationship we maintain.
            </p>
          </div>
          <div className="about-values__grid">
            {values.map(v => (
              <div key={v.title} className="about-value-card">
                <div className="about-value-card__icon">{v.icon}</div>
                <h3 className="about-value-card__title">{v.title}</h3>
                <p className="about-value-card__desc">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section about-timeline" style={{ background: 'var(--bg-light)' }}>
        <div className="container">
          <div className="text-center">
            <div className="section-label">Our Journey</div>
            <h2 className="section-title">Two Decades of Growth</h2>
          </div>
          <div className="about-timeline__list">
            {milestones.map((m, i) => (
              <div key={m.year} className={`timeline-item ${i % 2 === 0 ? 'timeline-item--left' : 'timeline-item--right'}`}>
                <div className="timeline-item__year">{m.year}</div>
                <div className="timeline-item__dot"></div>
                <div className="timeline-item__content">
                  <p>{m.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container about-cta__inner">
          <h2>Ready to Work with a Proven Technology Partner?</h2>
          <p>Let our team understand your challenges and propose the right solution for your business.</p>
          <div className="about-cta__actions">
            <Link to="/contact" className="btn btn-primary btn-lg">Book a Free Demo</Link>
            <a href="tel:+6073889903" className="btn btn-outline btn-lg">Call +607-388 9903</a>
          </div>
        </div>
      </section>
    </div>
  )
}
