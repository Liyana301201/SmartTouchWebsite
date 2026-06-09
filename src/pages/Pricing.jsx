import { Link } from 'react-router-dom'
import './Pricing.css'

const cctvPackages = [
  {
    name: 'Starter',
    price: 'RM 2,380',
    desc: 'Ideal for small offices and shops',
    cameras: '4 Cameras',
    features: [
      '4 HD IP cameras (indoor)',
      '1 x NVR with 1TB storage',
      'Remote viewing via mobile app',
      'Professional installation',
      '1-year warranty',
      'Basic motion detection',
    ],
    cta: 'Get This Package',
    highlight: false,
  },
  {
    name: 'Business',
    price: 'RM 4,800',
    desc: 'For medium offices and retail outlets',
    cameras: '8 Cameras',
    features: [
      '8 HD IP cameras (indoor + outdoor)',
      '1 x NVR with 2TB storage',
      'Remote live view and playback',
      'Professional installation',
      '2-year warranty',
      'Motion detection with alerts',
      'Night vision cameras included',
    ],
    cta: 'Get This Package',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom Quote',
    desc: 'For factories, warehouses, and large sites',
    cameras: '16+ Cameras',
    features: [
      '16+ HD / 4K IP cameras',
      'NVR with 4TB+ storage or cloud',
      'Central monitoring dashboard',
      'Professional installation & cabling',
      'Extended warranty plan',
      'Smart alerts with AI detection',
      'Dedicated support engineer',
    ],
    cta: 'Request a Quote',
    highlight: false,
  },
]

const hrModules = [
  {
    module: 'SmartPAL HRMS (Core)',
    pricing: 'Contact for Quote',
    pricingNote: 'Based on headcount and features',
    includes: ['Employee Records', 'Basic Payroll', 'Leave Module', 'Reports'],
  },
  {
    module: 'SmartClaim (Claims)',
    pricing: 'RM 3',
    pricingNote: 'per active headcount / month',
    includes: ['Expense Claim Submission', 'Multi-level Approval', 'Receipt Upload', 'Reimbursement Tracking'],
  },
  {
    module: 'SmartGoGo Mobile App',
    pricing: 'Contact for Quote',
    pricingNote: 'Per user per month or site licence',
    includes: ['Mobile Attendance', 'Leave Application', 'Payslip Access', 'Mobile Claims'],
  },
  {
    module: 'Time Attendance (TMS)',
    pricing: 'Contact for Quote',
    pricingNote: 'Based on devices and headcount',
    includes: ['Shift Management', 'Biometric Integration', 'Overtime Tracking', 'Exception Reports'],
  },
  {
    module: 'Access Control System',
    pricing: 'Contact for Quote',
    pricingNote: 'Based on number of doors and users',
    includes: ['Door Access Licence', 'User Management', 'Access Logs', 'Integration Support'],
  },
]

const faqs = [
  {
    q: 'How is the HRMS pricing structured?',
    a: 'SmartPAL HRMS pricing is typically based on the number of active employees (headcount) and the modules selected. We offer flexible plans for SMEs and larger enterprises. Contact us for a personalised quote.',
  },
  {
    q: 'Is there a minimum contract period?',
    a: 'Contract terms vary by product. Most software solutions offer annual licences, while hardware solutions include a warranty period. We do not impose unnecessarily long lock-in periods.',
  },
  {
    q: 'Do you offer a free trial or demo?',
    a: 'Yes! We offer free product demonstrations for all our software solutions. Book a demo via our contact form and our team will walk you through the system live.',
  },
  {
    q: 'Are implementation and training included?',
    a: 'Implementation and training are included in most packages. Complex multi-branch deployments may require a separate implementation fee — this will be clearly stated in your quotation.',
  },
  {
    q: 'Can I add modules later as my business grows?',
    a: 'Absolutely. Our modular approach means you can start with the basics and add features like SmartClaim, SmartGoGo mobile, or access control as your needs evolve.',
  },
  {
    q: 'What is included in your support plans?',
    a: 'All plans include email and phone support during business hours. Priority and extended-hour support plans are available. We also provide software updates and compliance patches at no extra charge.',
  },
]

export default function Pricing() {
  return (
    <div className="pricing" style={{ paddingTop: 'var(--navbar-height)' }}>
      <section className="page-header">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-label">Transparent Pricing</div>
          <h1 className="section-title">Simple, Flexible Pricing for Every Business</h1>
          <p className="section-subtitle">
            No hidden fees. No surprises. Get a clear quote tailored to your headcount, requirements, and budget.
          </p>
        </div>
      </section>

      {/* Note */}
      <div className="pricing-note">
        <div className="container">
          <div className="pricing-note__inner">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
            <p>
              Most HR and access control products are priced based on your specific requirements (headcount, number of locations, modules needed). Book a demo or call us for a personalised quote. <strong>CCTV packages</strong> have listed starting prices below.
            </p>
          </div>
        </div>
      </div>

      {/* CCTV Packages */}
      <section className="section pricing-cctv">
        <div className="container">
          <div className="text-center">
            <div className="section-label">CCTV Packages</div>
            <h2 className="section-title">CCTV & Surveillance Packages</h2>
            <p className="section-subtitle">
              Professional installation included. All packages come with remote monitoring capability.
            </p>
          </div>

          <div className="pricing-cctv__grid">
            {cctvPackages.map(pkg => (
              <div key={pkg.name} className={`pricing-card ${pkg.highlight ? 'pricing-card--featured' : ''}`}>
                {pkg.highlight && (
                  <div className="pricing-card__featured-label">Most Popular</div>
                )}
                <div className="pricing-card__header">
                  <div className="pricing-card__cam-count">{pkg.cameras}</div>
                  <h3 className="pricing-card__name">{pkg.name}</h3>
                  <p className="pricing-card__desc">{pkg.desc}</p>
                </div>
                <div className="pricing-card__price">
                  <span className="pricing-card__amount">{pkg.price}</span>
                  {pkg.name !== 'Enterprise' && (
                    <span className="pricing-card__period">installed</span>
                  )}
                </div>
                <ul className="pricing-card__features">
                  {pkg.features.map(f => (
                    <li key={f}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className={`btn ${pkg.highlight ? 'btn-primary' : 'btn-outline-primary'} pricing-card__cta`}>
                  {pkg.cta}
                </Link>
              </div>
            ))}
          </div>

          <p className="pricing-cctv__note">
            * Prices are indicative. Final pricing depends on cable runs, installation complexity, and specific camera models chosen. All prices include GST where applicable.
          </p>
        </div>
      </section>

      {/* HR Modules */}
      <section className="section pricing-hr" style={{ background: 'var(--bg-light)' }}>
        <div className="container">
          <div className="text-center">
            <div className="section-label">HR Software Modules</div>
            <h2 className="section-title">Flexible HR Module Pricing</h2>
            <p className="section-subtitle">
              Mix and match modules based on what your business actually needs. Add more as you grow.
            </p>
          </div>

          <div className="pricing-hr__table">
            {hrModules.map(mod => (
              <div key={mod.module} className="pricing-hr__row">
                <div className="pricing-hr__module-info">
                  <h4 className="pricing-hr__module-name">{mod.module}</h4>
                  <div className="pricing-hr__module-includes">
                    {mod.includes.map(inc => (
                      <span key={inc} className="pricing-hr__tag">{inc}</span>
                    ))}
                  </div>
                </div>
                <div className="pricing-hr__module-price">
                  <div className="pricing-hr__price-value">{mod.pricing}</div>
                  <div className="pricing-hr__price-note">{mod.pricingNote}</div>
                </div>
                <Link to="/contact" className="btn btn-outline-primary btn-sm pricing-hr__cta">
                  Get Quote
                </Link>
              </div>
            ))}
          </div>

          <div className="pricing-hr__note">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
            <p>All HR software packages include Malaysian statutory compliance (EPF, SOCSO, EIS, PCB), software updates, and standard support during business hours.</p>
          </div>
        </div>
      </section>

      {/* Why Our Pricing */}
      <section className="section pricing-why">
        <div className="container">
          <div className="text-center">
            <div className="section-label">Our Commitment</div>
            <h2 className="section-title">What Every Package Includes</h2>
          </div>
          <div className="pricing-why__grid">
            {[
              { icon: '🛠️', title: 'Implementation Support', desc: 'Our team sets up and configures the system for your company structure.' },
              { icon: '📚', title: 'User Training', desc: 'Training sessions for HR admins, managers, and employees.' },
              { icon: '🔄', title: 'Compliance Updates', desc: 'Free updates whenever EPF, SOCSO, or tax regulations change.' },
              { icon: '📞', title: 'Local Support', desc: 'Phone and email support from our Johor Bahru-based team.' },
            ].map(item => (
              <div key={item.title} className="pricing-why__card">
                <span className="pricing-why__icon">{item.icon}</span>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section pricing-faq" style={{ background: 'var(--bg-light)' }}>
        <div className="container">
          <div className="text-center">
            <div className="section-label">Common Questions</div>
            <h2 className="section-title">Frequently Asked Questions</h2>
          </div>
          <div className="pricing-faq__grid">
            {faqs.map(faq => (
              <div key={faq.q} className="faq-card">
                <h4 className="faq-card__q">{faq.q}</h4>
                <p className="faq-card__a">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pricing-cta">
        <div className="container pricing-cta__inner">
          <div>
            <h2>Get Your Custom Quote Today</h2>
            <p>Tell us about your business and we'll prepare a detailed proposal within 24 hours.</p>
          </div>
          <div className="pricing-cta__actions">
            <Link to="/contact" className="btn btn-primary btn-lg">Request a Quote</Link>
            <a href="tel:+6073889903" className="btn btn-outline btn-lg">Call +607-388 9903</a>
          </div>
        </div>
      </section>
    </div>
  )
}
