import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Products.css'

const categories = ['All', 'HR Software', 'Attendance', 'Access Control', 'Security', 'Mobile']

const products = [
  {
    id: 1,
    category: 'HR Software',
    title: 'SmartPAL HRMS & Payroll System',
    tagline: 'The all-in-one HR platform for Malaysian businesses',
    desc: 'SmartPAL is a comprehensive human resource management system (HRMS) designed specifically for Malaysian compliance requirements. From payroll processing to employee lifecycle management, SmartPAL automates your entire HR operation.',
    features: [
      'Automated payroll processing with EPF, SOCSO, EIS, and PCB calculation',
      'Employee master data management and contract tracking',
      'Leave management with approval workflows',
      'Claims and expense reimbursement module',
      'Shift and roster scheduling',
      'Cloud-based reporting and analytics dashboard',
      'Multi-branch and multi-company support',
      'Bank file generation for direct salary transfer',
    ],
    badge: 'Most Popular',
    badgeColor: 'orange',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="48" height="48">
        <path d="M32 38H16a4 4 0 01-4-4V10h24v24a4 4 0 01-4 4z"/>
        <path d="M20 10V6h8v4M20 18h8M20 24h8M20 30h4"/>
      </svg>
    ),
    color: 'blue',
  },
  {
    id: 2,
    category: 'Mobile',
    title: 'SmartGoGo Mobile HR Application',
    tagline: 'HR management in your employees\' pockets',
    desc: 'SmartGoGo is a mobile-first HR application that empowers employees and managers to handle everyday HR tasks on the go. Available for iOS and Android, it connects seamlessly with SmartPAL HRMS.',
    features: [
      'Mobile leave application and real-time approval',
      'GPS and geofencing attendance check-in/check-out',
      'Digital payslip access anytime, anywhere',
      'Expense claim submission with photo receipts',
      'Push notifications for pending approvals',
      'Employee directory and announcements',
      'Shift roster viewing on mobile',
      'Offline mode with auto-sync capability',
    ],
    badge: 'Mobile App',
    badgeColor: 'green',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="48" height="48">
        <rect x="12" y="4" width="24" height="40" rx="4"/>
        <line x1="24" y1="38" x2="24.01" y2="38" strokeWidth="2"/>
        <line x1="18" y1="12" x2="30" y2="12"/>
      </svg>
    ),
    color: 'orange',
  },
  {
    id: 3,
    category: 'HR Software',
    title: 'SmartLeave – Leave Management System',
    tagline: 'Streamlined leave tracking with automated approvals',
    desc: 'SmartLeave provides a complete leave management solution with configurable leave types, multi-level approval workflows, and real-time balance visibility — all compliant with Malaysia\'s Employment Act.',
    features: [
      'Configurable leave types (Annual, Medical, Maternity, etc.)',
      'Multi-tier approval chain configuration',
      'Real-time leave balance and calendar view',
      'Automatic accrual and carry-forward calculations',
      'Employment Act 2022 compliance built-in',
      'Integration with payroll for deduction calculation',
      'Leave encashment management',
      'Bulk leave import and export',
    ],
    badge: 'Leave System',
    badgeColor: 'blue',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="48" height="48">
        <rect x="6" y="8" width="36" height="36" rx="4"/>
        <line x1="32" y1="4" x2="32" y2="12"/>
        <line x1="16" y1="4" x2="16" y2="12"/>
        <line x1="6" y1="20" x2="42" y2="20"/>
        <rect x="16" y="28" width="8" height="8" rx="2"/>
      </svg>
    ),
    color: 'teal',
  },
  {
    id: 4,
    category: 'HR Software',
    title: 'E-Portal – Employee Self-Service System',
    tagline: 'Reduce HR admin by letting employees manage their own data',
    desc: 'The E-Portal gives employees 24/7 access to their HR records, payslips, leave balances, and personal details — reducing administrative burden on your HR department.',
    features: [
      'Employee self-service profile management',
      'Online payslip and EA form access',
      'Leave application and status tracking',
      'Claims submission and history',
      'Attendance record viewing',
      'HR announcements and notice board',
      'Document upload for employee records',
      'Multi-language interface support',
    ],
    badge: 'Self-Service',
    badgeColor: 'purple',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="48" height="48">
        <circle cx="24" cy="16" r="8"/>
        <path d="M8 42c0-8.837 7.163-16 16-16s16 7.163 16 16"/>
        <path d="M24 24v4M20 34l4 4 4-4"/>
      </svg>
    ),
    color: 'purple',
  },
  {
    id: 5,
    category: 'Attendance',
    title: 'Time Attendance Management System (TMS)',
    tagline: 'Accurate attendance tracking with biometric integration',
    desc: 'Our TMS provides real-time attendance data collection via biometric devices, RFID cards, and mobile check-ins. With flexible shift configurations and overtime calculation, it keeps your workforce on track.',
    features: [
      'Multi-device attendance capture (biometric, card, mobile)',
      'Flexible shift patterns and roster management',
      'Overtime, lateness, and early departure tracking',
      'Break time and meal time management',
      'Real-time attendance dashboard',
      'Automated exception reports',
      'Integration with SmartPAL payroll for deduction',
      'Multi-location centralized reporting',
    ],
    badge: 'Attendance',
    badgeColor: 'blue',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="48" height="48">
        <circle cx="24" cy="24" r="18"/>
        <polyline points="24 12 24 24 32 28"/>
      </svg>
    ),
    color: 'indigo',
  },
  {
    id: 6,
    category: 'Access Control',
    title: 'Access Control Systems',
    tagline: 'Secure every door with intelligent access management',
    desc: 'Our enterprise-grade access control systems provide granular control over who enters which areas of your facility — using facial recognition, fingerprint, card, PIN, or combination authentication.',
    features: [
      'Face recognition and fingerprint authentication',
      'RFID and smart card access management',
      'Multi-door and multi-zone configuration',
      'Time-based access rules per user or group',
      'Anti-passback and tailgating prevention',
      'Integration with turnstiles and barrier gates',
      'Real-time access event logs and audit trail',
      'Emergency lockdown and unlock functionality',
    ],
    badge: 'Access Control',
    badgeColor: 'red',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="48" height="48">
        <rect x="8" y="22" width="32" height="22" rx="3"/>
        <path d="M14 22V16a10 10 0 0120 0v6"/>
        <circle cx="24" cy="33" r="3"/>
        <line x1="24" y1="36" x2="24" y2="40"/>
      </svg>
    ),
    color: 'red',
  },
  {
    id: 7,
    category: 'Access Control',
    title: 'Biometric Face Recognition Devices',
    tagline: 'Contactless, hygienic, and highly accurate identity verification',
    desc: 'Our advanced facial recognition terminals use AI-powered algorithms to provide accurate identification — supporting masks and glasses — perfect for attendance and access control in any environment.',
    features: [
      'AI-powered liveness detection to prevent spoofing',
      'Works with masks and glasses',
      'Multi-person simultaneous recognition',
      'IP66 weatherproof models for outdoor use',
      'Local storage with cloud synchronisation',
      'Temperature screening integration (optional)',
      'Access control relay output built-in',
      'Up to 50,000 face templates storage',
    ],
    badge: 'Biometric',
    badgeColor: 'orange',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="48" height="48">
        <path d="M8 16V10a2 2 0 012-2h6M32 8h6a2 2 0 012 2v6M40 32v6a2 2 0 01-2 2h-6M16 40h-6a2 2 0 01-2-2v-6"/>
        <circle cx="24" cy="24" r="6"/>
        <path d="M18 18l-4-4M30 18l4-4M30 30l4 4M18 30l-4 4"/>
      </svg>
    ),
    color: 'orange',
  },
  {
    id: 8,
    category: 'Attendance',
    title: 'Fingerprint Attendance Devices',
    tagline: 'Reliable biometric attendance with proven accuracy',
    desc: 'High-accuracy fingerprint readers for attendance and access control, supporting both standalone and networked deployment. Compatible with all major biometric management software.',
    features: [
      'Optical and capacitive fingerprint sensors',
      'Fast verification under 0.5 seconds',
      'Large template capacity (up to 100,000)',
      'Network (TCP/IP) and USB connectivity',
      'Built-in RFID card reader (combo models)',
      'Battery backup for uninterrupted operation',
      'Anti-dust and fingerprint quality detection',
      'Compatible with SmartPAL TMS',
    ],
    badge: 'Biometric',
    badgeColor: 'green',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="48" height="48">
        <path d="M24 6c-8 0-14 5-14 12s4 10 8 14c2 2 4 5 4 10"/>
        <path d="M24 6c8 0 14 5 14 12s-4 10-8 14c-2 2-4 5-4 10"/>
        <path d="M18 14c0-3 3-6 6-6s6 3 6 6"/>
        <path d="M20 20c0-2 2-4 4-4s4 2 4 4v4"/>
      </svg>
    ),
    color: 'green',
  },
  {
    id: 9,
    category: 'Access Control',
    title: 'Turnstiles & Barrier Gates',
    tagline: 'Physical access control for high-traffic entry points',
    desc: 'Control pedestrian flow with our range of tripod turnstiles, full-height turnstiles, and automatic barrier gates — suitable for offices, factories, parking facilities, and public spaces.',
    features: [
      'Tripod, flap, and full-height turnstile options',
      'Vehicle barrier gates with RFID integration',
      'Integration with biometric and card readers',
      'Emergency auto-release for fire evacuation',
      'Bi-directional access with anti-tailgating',
      'Stainless steel construction for durability',
      'Traffic light indicators for user guidance',
      'Remote monitoring and control capability',
    ],
    badge: 'Physical Security',
    badgeColor: 'purple',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="48" height="48">
        <rect x="4" y="8" width="8" height="32" rx="2"/>
        <rect x="36" y="8" width="8" height="32" rx="2"/>
        <line x1="12" y1="24" x2="22" y2="24" strokeWidth="2"/>
        <line x1="26" y1="24" x2="36" y2="24" strokeWidth="2"/>
        <circle cx="24" cy="24" r="2" fill="currentColor"/>
      </svg>
    ),
    color: 'slate',
  },
  {
    id: 10,
    category: 'Security',
    title: 'CCTV & IP Camera Solutions',
    tagline: 'Professional surveillance for peace of mind',
    desc: 'From small offices to large factory complexes, our CCTV and IP camera solutions provide 24/7 surveillance with remote monitoring capability. Packages starting from RM 2,380.',
    features: [
      'HD and 4K IP camera options',
      'Indoor and outdoor (weatherproof) cameras',
      'Night vision and wide-angle lenses',
      'NVR/DVR recording with cloud backup',
      'Remote live-view via smartphone app',
      'Motion detection and smart alerts',
      'PoE (Power over Ethernet) simplification',
      'Scalable from 4 to 100+ cameras',
    ],
    badge: 'From RM 2,380',
    badgeColor: 'orange',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="48" height="48">
        <path d="M44 18l-10 6V24a2 2 0 00-2-2H8a2 2 0 00-2 2v16a2 2 0 002 2h24a2 2 0 002-2v-.5l10 6V18z"/>
        <circle cx="16" cy="32" r="4"/>
      </svg>
    ),
    color: 'teal',
  },
  {
    id: 11,
    category: 'Security',
    title: 'Visitor Management & Dormitory Solutions',
    tagline: 'Control and track who enters your premises',
    desc: 'A complete visitor management system for corporate offices, and an integrated dormitory management solution for worker accommodation facilities — with digital sign-in and identity verification.',
    features: [
      'Digital visitor pre-registration and invitation',
      'Photo capture and ID scanning',
      'Badge printing on arrival',
      'Host notification via SMS or email',
      'Visitor history and reporting',
      'Dormitory room allocation management',
      'Worker check-in/check-out tracking',
      'Integration with access control systems',
    ],
    badge: 'Visitor & Dorm',
    badgeColor: 'blue',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="48" height="48">
        <path d="M8 40V20l16-12 16 12v20H8z"/>
        <rect x="18" y="28" width="12" height="12" rx="2"/>
        <path d="M24 28v12"/>
      </svg>
    ),
    color: 'indigo',
  },
]

export default function Products() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? products
    : products.filter(p => p.category === activeCategory)

  return (
    <div className="products" style={{ paddingTop: 'var(--navbar-height)' }}>
      <section className="page-header">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-label">Our Products</div>
          <h1 className="section-title">Complete Workforce & Security Solutions</h1>
          <p className="section-subtitle">
            11 products designed to automate HR, track attendance, secure your facilities, and empower your employees — all from one trusted provider.
          </p>
        </div>
      </section>

      <section className="section products-list">
        <div className="container">
          {/* Filter */}
          <div className="products-filter">
            {categories.map(cat => (
              <button
                key={cat}
                className={`products-filter__btn ${activeCategory === cat ? 'products-filter__btn--active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="products-grid">
            {filtered.map(product => (
              <div key={product.id} className={`product-detail-card product-detail-card--${product.color}`}>
                {product.badge && (
                  <span className={`product-detail-card__badge badge badge-${product.badgeColor}`}>
                    {product.badge}
                  </span>
                )}
                <div className="product-detail-card__icon">
                  {product.icon}
                </div>
                <div className="product-detail-card__category">{product.category}</div>
                <h3 className="product-detail-card__title">{product.title}</h3>
                <p className="product-detail-card__tagline">{product.tagline}</p>
                <p className="product-detail-card__desc">{product.desc}</p>
                <div className="product-detail-card__divider"></div>
                <ul className="product-detail-card__features">
                  {product.features.map(f => (
                    <li key={f}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="product-detail-card__cta btn btn-outline-primary btn-sm">
                  Request Demo
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="products-cta">
        <div className="container products-cta__inner">
          <div>
            <h2>Not sure which product fits your needs?</h2>
            <p>Our consultants will assess your business and recommend the right combination of solutions.</p>
          </div>
          <div className="products-cta__actions">
            <Link to="/contact" className="btn btn-primary btn-lg">Talk to a Consultant</Link>
            <Link to="/pricing" className="btn btn-outline btn-lg">View Pricing</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
