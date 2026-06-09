import { Link } from 'react-router-dom'
import './Home.css'

const products = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="28" height="28">
        <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
      </svg>
    ),
    label: 'HR Software',
    title: 'SmartPAL HRMS',
    desc: 'Complete HR & payroll automation with EPF, SOCSO, and PCB compliance built for Malaysian businesses.',
    features: ['Payroll Processing', 'Employee Records', 'Leave Management', 'Claims & Expenses'],
    color: 'blue',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="28" height="28">
        <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/><line x1="12" y1="18" x2="12.01" y2="18"/>
      </svg>
    ),
    label: 'Mobile App',
    title: 'SmartGoGo',
    desc: 'Mobile-first HR platform letting employees manage leave, claims, and attendance from anywhere.',
    features: ['Leave Application', 'Mobile Attendance', 'Payslip Access', 'Claim Submission'],
    color: 'orange',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="28" height="28">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
      </svg>
    ),
    label: 'Leave System',
    title: 'SmartLeave',
    desc: 'Streamlined leave management with multi-tier approval workflows and real-time balance tracking.',
    features: ['Approval Workflows', 'Balance Tracking', 'Policy Configuration', 'Integration Ready'],
    color: 'green',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="28" height="28">
        <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
      </svg>
    ),
    label: 'Attendance',
    title: 'Time Attendance (TMS)',
    desc: 'Real-time attendance tracking with biometric integration and multi-shift scheduling.',
    features: ['Biometric Sync', 'Shift Management', 'Overtime Tracking', 'Analytics'],
    color: 'purple',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="28" height="28">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>
      </svg>
    ),
    label: 'Access Control',
    title: 'Access Control Systems',
    desc: 'Enterprise-grade door access, turnstiles, and barrier gates with face recognition technology.',
    features: ['Face Recognition', 'Card & PIN Access', 'Multi-Door Management', 'Audit Logs'],
    color: 'red',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="28" height="28">
        <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z"/>
        <circle cx="12" cy="13" r="4"/>
      </svg>
    ),
    label: 'Security',
    title: 'CCTV & IP Cameras',
    desc: 'Professional CCTV installation and monitoring solutions for offices, factories, and dormitories.',
    features: ['HD IP Cameras', 'Cloud Recording', 'Remote Monitoring', 'Smart Alerts'],
    color: 'teal',
  },
]

const benefits = [
  {
    icon: '🏆',
    title: '20+ Years Experience',
    desc: 'Two decades of delivering HR and security technology solutions across Malaysia and Singapore.',
  },
  {
    icon: '🔒',
    title: 'Regulatory Compliant',
    desc: 'Fully compliant with EPF, SOCSO, EIS, and PCB requirements — always up-to-date with Malaysian labour law.',
  },
  {
    icon: '📱',
    title: 'Mobile-First Design',
    desc: 'Manage your entire workforce from any device with our intuitive mobile applications.',
  },
  {
    icon: '☁️',
    title: 'Cloud & On-Premise',
    desc: 'Flexible deployment options — choose cloud-based or on-premise depending on your security needs.',
  },
  {
    icon: '🤝',
    title: 'Dedicated Support',
    desc: 'Local Malaysian support team with fast response times and hands-on implementation assistance.',
  },
  {
    icon: '🔗',
    title: 'Seamless Integration',
    desc: 'Connect with existing ERP, accounting, and third-party payroll systems effortlessly.',
  },
]

const stats = [
  { value: '20+', label: 'Years in Business' },
  { value: '1,000+', label: 'Happy Clients' },
  { value: '2', label: 'Countries Served' },
  { value: '10+', label: 'Product Solutions' },
]

const steps = [
  {
    num: '01',
    title: 'Book a Free Demo',
    desc: 'Schedule a personalised demo with our product specialists to see your solutions in action.',
  },
  {
    num: '02',
    title: 'Custom Implementation',
    desc: 'Our team configures and deploys the system to match your company structure and workflows.',
  },
  {
    num: '03',
    title: 'Training & Onboarding',
    desc: 'Comprehensive training for your HR team, managers, and employees to ensure smooth adoption.',
  },
  {
    num: '04',
    title: 'Ongoing Support',
    desc: 'Dedicated local support and regular updates to keep your system running at peak performance.',
  },
]

export default function Home() {
  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero__bg-shapes">
          <div className="hero__shape hero__shape--1"></div>
          <div className="hero__shape hero__shape--2"></div>
          <div className="hero__shape hero__shape--3"></div>
        </div>
        <div className="container hero__inner">
          <div className="hero__content">
            <div className="hero__badge">
              <span className="hero__badge-dot"></span>
              Trusted by 1,000+ businesses in Malaysia &amp; Singapore
            </div>
            <h1 className="hero__title">
              Build a <span className="hero__title-highlight">Smarter Workforce</span><br />
              &amp; Safer Operations
            </h1>
            <p className="hero__subtitle">
              Integrated HR automation, payroll compliance, biometric access control, and smart security solutions — all from one trusted provider with 20+ years of experience.
            </p>
            <div className="hero__actions">
              <Link to="/contact" className="btn btn-primary btn-lg">
                Book a Free Demo
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </Link>
              <Link to="/products" className="btn btn-outline btn-lg">
                Explore Products
              </Link>
            </div>
            <div className="hero__tags">
              <span>✓ EPF &amp; SOCSO Compliant</span>
              <span>✓ No Long-Term Lock-in</span>
              <span>✓ Local Support Team</span>
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__card hero__card--main">
              <div className="hero__card-header">
                <div className="hero__card-avatar">ST</div>
                <div>
                  <div className="hero__card-name">SmartPAL Dashboard</div>
                  <div className="hero__card-role">HR &amp; Payroll System</div>
                </div>
                <div className="hero__status-dot"></div>
              </div>
              <div className="hero__metrics">
                <div className="hero__metric">
                  <span className="hero__metric-value">247</span>
                  <span className="hero__metric-label">Active Employees</span>
                </div>
                <div className="hero__metric">
                  <span className="hero__metric-value">RM 185K</span>
                  <span className="hero__metric-label">Monthly Payroll</span>
                </div>
                <div className="hero__metric">
                  <span className="hero__metric-value">98.4%</span>
                  <span className="hero__metric-label">Attendance Rate</span>
                </div>
              </div>
              <div className="hero__chart">
                <div className="hero__chart-bar" style={{ height: '60%' }}></div>
                <div className="hero__chart-bar" style={{ height: '80%' }}></div>
                <div className="hero__chart-bar" style={{ height: '70%' }}></div>
                <div className="hero__chart-bar" style={{ height: '90%' }}></div>
                <div className="hero__chart-bar" style={{ height: '75%' }}></div>
                <div className="hero__chart-bar" style={{ height: '85%' }}></div>
                <div className="hero__chart-bar hero__chart-bar--active" style={{ height: '95%' }}></div>
              </div>
            </div>

            <div className="hero__card hero__card--float hero__card--access">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>
              </svg>
              <div>
                <div className="hero__float-title">Access Granted</div>
                <div className="hero__float-sub">Gate A · 09:02 AM</div>
              </div>
            </div>

            <div className="hero__card hero__card--float hero__card--leave">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
              <div>
                <div className="hero__float-title">Leave Approved</div>
                <div className="hero__float-sub">3 pending today</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="stats-bar">
        <div className="container stats-bar__inner">
          {stats.map(stat => (
            <div key={stat.label} className="stats-bar__item">
              <div className="stats-bar__value">{stat.value}</div>
              <div className="stats-bar__label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Products Grid */}
      <section className="section home-products">
        <div className="container">
          <div className="text-center">
            <div className="section-label">Our Solutions</div>
            <h2 className="section-title">Everything Your Business Needs</h2>
            <p className="section-subtitle">
              From HR automation to physical security, SmartTouch delivers end-to-end technology solutions that grow with your business.
            </p>
          </div>

          <div className="home-products__grid">
            {products.map(product => (
              <div key={product.title} className={`product-card product-card--${product.color}`}>
                <div className="product-card__header">
                  <div className="product-card__icon-wrap">
                    {product.icon}
                  </div>
                  <span className="product-card__label">{product.label}</span>
                </div>
                <h3 className="product-card__title">{product.title}</h3>
                <p className="product-card__desc">{product.desc}</p>
                <ul className="product-card__features">
                  {product.features.map(f => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <Link to="/products" className="product-card__link">
                  Learn More
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Link>
              </div>
            ))}
          </div>

          <div className="text-center" style={{ marginTop: '48px' }}>
            <Link to="/products" className="btn btn-outline-primary btn-lg">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section home-benefits" style={{ background: 'var(--bg-light)' }}>
        <div className="container">
          <div className="text-center">
            <div className="section-label">Why SmartTouch</div>
            <h2 className="section-title">The Trusted Choice for Malaysian Businesses</h2>
            <p className="section-subtitle">
              We combine deep local expertise with cutting-edge technology to deliver solutions that actually work in the Malaysian business environment.
            </p>
          </div>

          <div className="home-benefits__grid">
            {benefits.map(b => (
              <div key={b.title} className="benefit-card">
                <div className="benefit-card__icon">{b.icon}</div>
                <h3 className="benefit-card__title">{b.title}</h3>
                <p className="benefit-card__desc">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section home-process">
        <div className="container">
          <div className="text-center">
            <div className="section-label">Getting Started</div>
            <h2 className="section-title">Up &amp; Running in 4 Simple Steps</h2>
            <p className="section-subtitle">
              Our proven implementation process gets your team productive quickly, with minimal disruption to your operations.
            </p>
          </div>

          <div className="home-process__grid">
            {steps.map((step, i) => (
              <div key={step.num} className="process-step">
                <div className="process-step__num">{step.num}</div>
                {i < steps.length - 1 && <div className="process-step__line"></div>}
                <h3 className="process-step__title">{step.title}</h3>
                <p className="process-step__desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="home-cta">
        <div className="container home-cta__inner">
          <div className="home-cta__content">
            <h2 className="home-cta__title">Ready to Transform Your Workforce Management?</h2>
            <p className="home-cta__subtitle">
              Join over 1,000 businesses in Malaysia and Singapore who trust SmartTouch for their HR and security needs.
            </p>
          </div>
          <div className="home-cta__actions">
            <Link to="/contact" className="btn btn-primary btn-lg">
              Book a Free Demo
            </Link>
            <a href="tel:+6073889903" className="btn btn-outline btn-lg">
              Call +607-388 9903
            </a>
          </div>
        </div>
      </section>

      {/* Compliance Strip */}
      <section className="section-sm compliance-strip">
        <div className="container">
          <div className="text-center" style={{ marginBottom: '32px' }}>
            <div className="section-label">Compliance &amp; Integration</div>
            <h3 className="section-title">Built for Malaysian Regulatory Requirements</h3>
          </div>
          <div className="compliance-strip__badges">
            {['EPF / KWSP', 'SOCSO / PERKESO', 'EIS', 'PCB / Tax', 'Employment Act', 'PDPA Compliant', 'SSM Registered'].map(badge => (
              <div key={badge} className="compliance-badge">
                <span>✓</span> {badge}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
