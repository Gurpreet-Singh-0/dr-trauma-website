import React from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_INFO, SERVICES } from '../data/siteData';
import { getSmsUrl, getWhatsAppUrl } from '../utils/messaging';

export default function HomePage() {
  const quickMsg =
    'Hi, I need emergency cleanup / restoration assistance in the Grande Prairie area.';

  return (
    <>
      {/* Hero Section */}
      <section className="hero-band">
        <div className="container hero-grid">
          <div className="hero-main">
            <p className="kicker">Grande Prairie &amp; Peace Region, Alberta</p>
            <h1>
              Emergency Restoration &amp; Specialty Cleanup You Can Reach Directly.
            </h1>
            <p className="hero-lead">
              Controlled, professional response for water damage, fire and smoke
              cleanup, trauma scenes, and biohazard remediation. Direct point of
              contact for homeowners, property managers, and restoration
              contractors.
            </p>
            <div className="btn-row">
              <a href={CONTACT_INFO.phoneHref} className="btn btn-emergency">
                Call {CONTACT_INFO.phoneDisplay}
              </a>
              <Link to="/contact" className="btn btn-primary">
                Book a Service
              </Link>
              <Link to="/partners" className="btn btn-outline">
                Subcontractor Support
              </Link>
            </div>
            <ul className="check-row">
              <li>24/7 Emergency Inquiries</li>
              <li>Insurance-Ready Documentation</li>
              <li>IICRC Trauma &amp; Crime Scene</li>
            </ul>
          </div>

          <aside className="dispatch-box" aria-label="Direct Dispatch Panel">
            <div className="dispatch-header">
              <span className="status-tag">DIRECT DISPATCH</span>
              <span className="mono">{CONTACT_INFO.city}</span>
            </div>
            <h2>Need someone on site?</h2>
            <p>
              Reach <strong>{CONTACT_INFO.contactPerson}</strong> directly by
              phone, text message, or WhatsApp for urgent jobs or overflow
              restoration support.
            </p>
            <div className="dispatch-phone">
              <a href={CONTACT_INFO.phoneHref}>{CONTACT_INFO.phoneDisplay}</a>
            </div>
            <div className="dispatch-actions">
              <a href={getSmsUrl(quickMsg)} className="btn btn-outline full">
                Open Text Message (SMS)
              </a>
              <a
                href={getWhatsAppUrl(quickMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp full"
              >
                Message on WhatsApp
              </a>
              <Link to="/contact" className="btn btn-primary full">
                Fill Out Booking Form
              </Link>
            </div>
          </aside>
        </div>
      </section>

      {/* Fact Strip */}
      <section className="fact-strip">
        <div className="container fact-grid">
          <div className="fact-item">
            <strong className="mono">24/7</strong>
            <span>Emergency response availability</span>
          </div>
          <div className="fact-item">
            <strong className="mono">1 Point</strong>
            <span>Direct local contact—no call centres</span>
          </div>
          <div className="fact-item">
            <strong className="mono">IICRC</strong>
            <span>Trauma &amp; Crime Scene qualified</span>
          </div>
          <div className="fact-item">
            <strong className="mono">Peace Region</strong>
            <span>Based in Grande Prairie, AB</span>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="band">
        <div className="container">
          <div className="band-header split">
            <div>
              <p className="kicker">Core Capabilities</p>
              <h2>Specialty cleanup when standard cleaning isn&apos;t enough.</h2>
            </div>
            <Link to="/services" className="text-link">
              View full service details &amp; process →
            </Link>
          </div>

          <div className="grid-2">
            {SERVICES.map((service) => (
              <article key={service.id} className="plain-card">
                <span className="card-code mono">{service.code}</span>
                <h3>{service.title}</h3>
                <p>{service.shortDesc}</p>
                <ul className="plain-list">
                  {service.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                <div className="card-footer">
                  <Link
                    to={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="text-link"
                  >
                    Book {service.title} →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Partner Callout */}
      <section className="band band-tinted">
        <div className="container split-band">
          <div>
            <p className="kicker">For Restoration Contractors &amp; Insurers</p>
            <h2>Reliable subcontractor capacity in Grande Prairie.</h2>
            <p className="body-copy">
              When your regular crews are stretched thin during high-volume
              periods or after-hours calls, Dr. Trauma Cleanup Services provides
              dependable field labour, specialty remediation, and clean
              documentation that fits straight into your project file.
            </p>
            <div className="btn-row">
              <Link to="/partners" className="btn btn-primary">
                Explore Partner Support
              </Link>
              <Link
                to="/contact?service=Vendor%20%2F%20Subcontractor%20Partnership"
                className="btn btn-outline"
              >
                Discuss Vendor Setup
              </Link>
            </div>
          </div>

          <div className="credential-card">
            <p className="kicker">Verified Credential</p>
            <h3>IICRC Trauma &amp; Crime Scene</h3>
            <p>
              Dakshit Dakshit is listed on the provided IICRC certificate as a
              registrant in good standing, qualified by service and examination
              in Trauma &amp; Crime Scene (certificate expiration shown: October
              31, 2026).
            </p>
            <Link to="/about" className="text-link">
              About our standards &amp; coverage →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
