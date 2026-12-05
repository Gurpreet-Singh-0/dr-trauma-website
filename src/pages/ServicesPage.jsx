import React from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_INFO, PROCESS_STEPS, SERVICES } from '../data/siteData';
import { getSmsUrl, getWhatsAppUrl } from '../utils/messaging';

export default function ServicesPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="kicker">Services &amp; Process</p>
          <h1>Restoration &amp; Specialty Cleanup Services</h1>
          <p className="page-lead">
            Controlled field response for residential, commercial, and
            subcontracted restoration scopes across Grande Prairie and the Peace
            Region.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="container">
          <div className="service-stack">
            {SERVICES.map((service) => {
              const directMsg = `Hi, I would like to inquire about ${service.title} in the Grande Prairie / Peace Region area.`;
              return (
                <article key={service.id} id={service.id} className="service-row">
                  <div className="service-row-main">
                    <span className="card-code mono">{service.code}</span>
                    <h2>{service.title}</h2>
                    <p className="body-copy">{service.description}</p>
                    <div className="btn-row compact">
                      <Link
                        to={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="btn btn-primary btn-sm"
                      >
                        Request This Service
                      </Link>
                      <a
                        href={getSmsUrl(directMsg)}
                        className="btn btn-outline btn-sm"
                      >
                        Text (SMS)
                      </a>
                      <a
                        href={getWhatsAppUrl(directMsg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-whatsapp btn-sm"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </div>
                  <div className="service-row-scope">
                    <h4>Typical Scope Included</h4>
                    <ul className="plain-list">
                      {service.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="band band-dark">
        <div className="container">
          <div className="band-header">
            <p className="kicker inverse">How We Work</p>
            <h2>Four straightforward steps from dispatch to documentation.</h2>
          </div>

          <div className="grid-4">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="process-col">
                <span className="mono step-num">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-tinted">
        <div className="container cta-inline">
          <div>
            <h2>Have an active job right now?</h2>
            <p className="body-copy">
              Call {CONTACT_INFO.phoneDisplay} directly or send job details via
              SMS, WhatsApp, or Email.
            </p>
          </div>
          <div className="btn-row">
            <a href={CONTACT_INFO.phoneHref} className="btn btn-emergency">
              Call {CONTACT_INFO.phoneDisplay}
            </a>
            <Link to="/contact" className="btn btn-primary">
              Go to Booking Form
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
