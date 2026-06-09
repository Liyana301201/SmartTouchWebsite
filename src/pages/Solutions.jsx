import { Link } from 'react-router-dom'
import './Solutions.css'

const solutions = [
  {
    id: 'hr-automation',
    icon: '👥',
    title: 'HR Automation',
    subtitle: 'From hire to retire, automated',
    desc: 'Eliminate manual HR processes with SmartPAL\'s comprehensive automation suite — covering the entire employee lifecycle from onboarding to offboarding.',
    keyPoints: [
      'Automated payroll processing with zero errors',
      'Employee records and document management',
      'Performance appraisal and KPI tracking',
      'Termination and clearance workflows',
    ],
    products: ['SmartPAL HRMS', 'E-Portal', 'SmartLeave'],
    color: 'blue',
    industries: ['All Industries'],
  },
  {
    id: 'payroll-compliance',
    icon: '💰',
    title: 'Payroll & Compliance',
    subtitle: 'Stay compliant with Malaysian law',
    desc: 'SmartPAL payroll handles all Malaysian statutory contributions automatically — EPF, SOCSO, EIS, and PCB — so you never miss a submission deadline or calculation.',
    keyPoints: [
      'Auto EPF, SOCSO, EIS, and PCB calculation',
      'Bank file generation for salary transfers',
      'EA form and PCB2 form generation',
      'Employment Act 2022 compliance',
    ],
    products: ['SmartPAL HRMS'],
    color: 'green',
    industries: ['Manufacturing', 'Retail', 'Hospitality', 'Services'],
  },
  {
    id: 'attendance-shift',
    icon: '⏰',
    title: 'Attendance & Shift Management',
    subtitle: 'Know who\'s working, when, and where',
    desc: 'Track attendance with pinpoint accuracy using biometric devices, mobile GPS check-in, and RFID cards. Configure complex shift patterns with ease and automate exception reporting.',
    keyPoints: [
      'Multi-method attendance capture',
      'Rotating and fixed shift configurations',
      'Overtime and lateness auto-calculation',
      'Real-time workforce visibility dashboard',
    ],
    products: ['Time Attendance (TMS)', 'SmartGoGo', 'Fingerprint Devices'],
    color: 'orange',
    industries: ['Manufacturing', 'Construction', 'Logistics', 'F&B'],
  },
  {
    id: 'mobile-selfservice',
    icon: '📱',
    title: 'Mobile Self-Service',
    subtitle: 'Empower employees, reduce admin load',
    desc: 'Give your employees the SmartGoGo mobile app and E-Portal to manage their own HR needs — reducing repetitive admin tasks for HR teams by up to 60%.',
    keyPoints: [
      'Mobile leave application and approval',
      'GPS attendance check-in from anywhere',
      'Digital payslip and EA form access',
      'Expense claim with photo upload',
    ],
    products: ['SmartGoGo', 'E-Portal', 'SmartLeave'],
    color: 'purple',
    industries: ['Field Teams', 'Remote Workers', 'Multi-Location'],
  },
  {
    id: 'access-security',
    icon: '🔐',
    title: 'Access Control & Physical Security',
    subtitle: 'Secure your premises intelligently',
    desc: 'Deploy enterprise-grade access control across all entry points with facial recognition, fingerprint, RFID, and PIN options — integrated with turnstiles and barrier gates for seamless flow.',
    keyPoints: [
      'Face recognition for contactless entry',
      'Fine-grained door and zone permissions',
      'Complete audit trail for compliance',
      'Emergency lockdown capability',
    ],
    products: ['Access Control Systems', 'Face Recognition Devices', 'Turnstiles & Gates'],
    color: 'red',
    industries: ['Corporate Offices', 'Manufacturing', 'Data Centres', 'Hospitals'],
  },
  {
    id: 'cctv-monitoring',
    icon: '📹',
    title: 'CCTV & Video Monitoring',
    subtitle: '24/7 surveillance and remote monitoring',
    desc: 'Professional CCTV and IP camera installation with remote monitoring capability — from compact 4-camera office setups to 100+ camera enterprise deployments. Packages from RM 2,380.',
    keyPoints: [
      'HD and 4K resolution cameras',
      'Remote live-view on smartphone',
      'Motion detection and smart alerts',
      'Cloud and local NVR recording',
    ],
    products: ['CCTV & IP Camera Solutions'],
    color: 'teal',
    industries: ['Retail', 'Factories', 'Warehouses', 'Dormitories'],
  },
  {
    id: 'visitor-dormitory',
    icon: '🏢',
    title: 'Visitor & Dormitory Management',
    subtitle: 'Control who enters your premises',
    desc: 'Digitise your visitor management process with pre-registration, photo capture, badge printing, and host notifications. For worker accommodation, manage room allocation and check-in/out digitally.',
    keyPoints: [
      'Digital visitor pre-registration',
      'ID scanning and badge printing',
      'Host notification via SMS/email',
      'Worker dormitory room tracking',
    ],
    products: ['Visitor Management System'],
    color: 'indigo',
    industries: ['Corporate', 'Manufacturing', 'Worker Accommodation'],
  },
  {
    id: 'multi-location',
    icon: '🌍',
    title: 'Multi-Location Workforce Management',
    subtitle: 'One system for all your branches',
    desc: 'Manage employees across multiple branches, factories, or cities from a single centralised system. Consolidate attendance, leave, and payroll reports with ease.',
    keyPoints: [
      'Centralised multi-branch dashboard',
      'Branch-level access and approval control',
      'Consolidated payroll across locations',
      'Cross-branch employee transfer management',
    ],
    products: ['SmartPAL HRMS', 'TMS', 'Access Control'],
    color: 'blue',
    industries: ['Retail Chains', 'Restaurant Groups', 'Logistics', 'Construction'],
  },
]

const industries = [
  { icon: '🏭', name: 'Manufacturing' },
  { icon: '🏪', name: 'Retail & F&B' },
  { icon: '🚚', name: 'Logistics' },
  { icon: '🏗️', name: 'Construction' },
  { icon: '🏨', name: 'Hospitality' },
  { icon: '🏥', name: 'Healthcare' },
  { icon: '🏢', name: 'Corporate' },
  { icon: '🏘️', name: 'Dormitories' },
]

export default function Solutions() {
  return (
    <div className="solutions" style={{ paddingTop: 'var(--navbar-height)' }}>
      <section className="page-header">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-label">Business Solutions</div>
          <h1 className="section-title">Solutions for Every Business Challenge</h1>
          <p className="section-subtitle">
            Whether you need to streamline payroll, track attendance, secure your premises, or manage a distributed workforce — we have a proven solution for you.
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="section solutions-list">
        <div className="container">
          <div className="solutions-grid">
            {solutions.map(sol => (
              <div key={sol.id} className={`solution-card solution-card--${sol.color}`}>
                <div className="solution-card__icon">{sol.icon}</div>
                <div className="solution-card__content">
                  <div className="solution-card__subtitle">{sol.subtitle}</div>
                  <h3 className="solution-card__title">{sol.title}</h3>
                  <p className="solution-card__desc">{sol.desc}</p>
                  <ul className="solution-card__points">
                    {sol.keyPoints.map(p => (
                      <li key={p}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12"/>
                        </svg>
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="solution-card__footer">
                    <div className="solution-card__products">
                      <span className="solution-card__products-label">Products used:</span>
                      <div className="solution-card__product-tags">
                        {sol.products.map(p => (
                          <span key={p} className="solution-card__tag">{p}</span>
                        ))}
                      </div>
                    </div>
                    <div className="solution-card__industries">
                      {sol.industries.map(ind => (
                        <span key={ind} className="solution-card__industry-tag">{ind}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="section solutions-industries" style={{ background: 'var(--bg-light)' }}>
        <div className="container">
          <div className="text-center">
            <div className="section-label">Industries We Serve</div>
            <h2 className="section-title">Built for Your Industry</h2>
            <p className="section-subtitle">
              Our solutions are deployed across a wide range of industries in Malaysia and Singapore.
            </p>
          </div>
          <div className="solutions-industries__grid">
            {industries.map(ind => (
              <div key={ind.name} className="industry-card">
                <span className="industry-card__icon">{ind.icon}</span>
                <span className="industry-card__name">{ind.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="solutions-cta">
        <div className="container solutions-cta__inner">
          <div className="solutions-cta__content">
            <h2>Find the Right Solution for Your Business</h2>
            <p>Book a free consultation and let our experts recommend the perfect combination of products.</p>
          </div>
          <div className="solutions-cta__actions">
            <Link to="/contact" className="btn btn-primary btn-lg">Book a Free Consultation</Link>
            <Link to="/products" className="btn btn-outline btn-lg">Browse All Products</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
