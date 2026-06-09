import { useState } from 'react'
import './Contact.css'

const inquiryTypes = [
  'SmartPAL HRMS / Payroll',
  'SmartGoGo Mobile App',
  'SmartLeave / E-Portal',
  'Time Attendance System',
  'Access Control System',
  'CCTV / IP Cameras',
  'Visitor / Dormitory Management',
  'General Inquiry',
]

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    employees: '',
    inquiry: '',
    message: '',
    demo: false,
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = e => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = e => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="contact" style={{ paddingTop: 'var(--navbar-height)' }}>
      <section className="page-header">
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="section-label">Get In Touch</div>
          <h1 className="section-title">Talk to Our Team Today</h1>
          <p className="section-subtitle">
            Whether you need a product demo, a custom quote, or just want to learn more — our team is ready to help.
          </p>
        </div>
      </section>

      <section className="section contact-main">
        <div className="container contact-main__grid">
          {/* Form */}
          <div className="contact-form-wrap">
            <h2 className="contact-form-wrap__title">Send Us a Message</h2>
            <p className="contact-form-wrap__sub">We'll get back to you within 1 business day.</p>

            {submitted ? (
              <div className="contact-success">
                <div className="contact-success__icon">✓</div>
                <h3>Message Received!</h3>
                <p>
                  Thank you for reaching out. One of our consultants will contact you within 1 business day to discuss your requirements.
                </p>
                <p style={{ marginTop: '12px' }}>
                  For urgent inquiries, call us at <a href="tel:+6073889903">+607-388 9903</a> or WhatsApp <a href="https://wa.me/60115354903" target="_blank" rel="noopener noreferrer">+6011-5354 9903</a>.
                </p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="contact-form__row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="name">Full Name *</label>
                    <input
                      className="form-input"
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="company">Company Name *</label>
                    <input
                      className="form-input"
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Your company name"
                      required
                    />
                  </div>
                </div>

                <div className="contact-form__row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Email Address *</label>
                    <input
                      className="form-input"
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="phone">Phone Number *</label>
                    <input
                      className="form-input"
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+60 12 345 6789"
                      required
                    />
                  </div>
                </div>

                <div className="contact-form__row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="employees">Number of Employees</label>
                    <select
                      className="form-input"
                      id="employees"
                      name="employees"
                      value={formData.employees}
                      onChange={handleChange}
                    >
                      <option value="">Select company size</option>
                      <option value="1-20">1 – 20</option>
                      <option value="21-50">21 – 50</option>
                      <option value="51-100">51 – 100</option>
                      <option value="101-300">101 – 300</option>
                      <option value="300+">300+</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="inquiry">Area of Inquiry *</label>
                    <select
                      className="form-input"
                      id="inquiry"
                      name="inquiry"
                      value={formData.inquiry}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Select a product / area</option>
                      {inquiryTypes.map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">Message / Requirements</label>
                  <textarea
                    className="form-input"
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your current challenges, number of locations, specific requirements, or any questions you have..."
                    rows={5}
                  />
                </div>

                <label className="contact-form__checkbox">
                  <input
                    type="checkbox"
                    name="demo"
                    checked={formData.demo}
                    onChange={handleChange}
                  />
                  <span>I would like to book a free product demo</span>
                </label>

                <button type="submit" className="btn btn-primary btn-lg contact-form__submit">
                  Send Message
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </button>
              </form>
            )}
          </div>

          {/* Info Panel */}
          <div className="contact-info">
            <div className="contact-info__card">
              <h3 className="contact-info__title">Contact Information</h3>

              <div className="contact-info__items">
                <div className="contact-info__item">
                  <div className="contact-info__icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                    </svg>
                  </div>
                  <div>
                    <div className="contact-info__label">Head Office</div>
                    <div className="contact-info__value">
                      36-02 &amp; 36-03, Jalan Permas 10,<br />
                      Bandar Baru Permas Jaya,<br />
                      81750 Masai, Johor, Malaysia
                    </div>
                  </div>
                </div>

                <div className="contact-info__item">
                  <div className="contact-info__icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.77 11a19.79 19.79 0 01-3.07-8.67A2 2 0 012.68 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.91 9.91a16 16 0 006.16 6.16l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="contact-info__label">Phone</div>
                    <a href="tel:+6073889903" className="contact-info__value contact-info__link">+607-388 9903</a>
                    <br />
                    <a href="tel:+60115354903" className="contact-info__value contact-info__link">+6011-5354 9903 (Mobile)</a>
                  </div>
                </div>

                <div className="contact-info__item">
                  <div className="contact-info__icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                  <div>
                    <div className="contact-info__label">Email</div>
                    <a href="mailto:sales@smartouch.com.my" className="contact-info__value contact-info__link">sales@smartouch.com.my</a>
                  </div>
                </div>

                <div className="contact-info__item">
                  <div className="contact-info__icon" style={{ background: '#dcfce7', color: '#166534' }}>
                    <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="contact-info__label">WhatsApp</div>
                    <a href="https://wa.me/60115354903" target="_blank" rel="noopener noreferrer" className="contact-info__value contact-info__link">+6011-5354 9903</a>
                  </div>
                </div>

                <div className="contact-info__item">
                  <div className="contact-info__icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                    </svg>
                  </div>
                  <div>
                    <div className="contact-info__label">Business Hours</div>
                    <div className="contact-info__value">
                      Mon – Fri: 9:00 AM – 6:00 PM<br />
                      Sat: 9:00 AM – 1:00 PM<br />
                      <span style={{ color: 'var(--text-light)', fontSize: '13px' }}>Sun &amp; Public Holidays: Closed</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="contact-quick-actions">
              <h4>Quick Contact</h4>
              <a href="tel:+6073889903" className="contact-quick-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.77 11a19.79 19.79 0 01-3.07-8.67A2 2 0 012.68 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.91 9.91a16 16 0 006.16 6.16l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
                </svg>
                Call +607-388 9903
              </a>
              <a href="https://wa.me/60115354903" target="_blank" rel="noopener noreferrer" className="contact-quick-btn contact-quick-btn--whatsapp">
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                WhatsApp Us Now
              </a>
              <a href="mailto:sales@smartouch.com.my" className="contact-quick-btn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                </svg>
                Email Sales Team
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="contact-map">
        <div className="contact-map__placeholder">
          <div className="contact-map__content">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
            </svg>
            <h3>Smart Touch Technology Sdn Bhd</h3>
            <p>36-02 &amp; 36-03, Jalan Permas 10, Bandar Baru Permas Jaya, 81750 Masai, Johor, Malaysia</p>
            <a
              href="https://www.google.com/maps/search/Jalan+Permas+10+Bandar+Baru+Permas+Jaya+Masai+Johor"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              Open in Google Maps
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
