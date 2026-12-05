import React from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_INFO, PARTNER_BENEFITS } from '../data/siteData';
import { getSmsUrl, getWhatsAppUrl } from '../utils/messaging';

export default function PartnersPage() {
  const partnerMsg =
    'Hi Dakshit, I am reaching out regarding subcontractor / vendor partnership support in the Peace Region.';

  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="kicker">For Restoration Companies, Insurers &amp; Property Managers</p>
          <h1>Dependable Subcontractor Capacity in the Peace Region</h1>
          <p className="page-lead">
            Dr. Trauma Cleanup Services works alongside restoration contractors,
            insurance networks, commercial operators, and property managers who
            need reliable boots on the ground in Grande Prairie and surrounding
            communities.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="container">
          <div className="grid-2">
            {PARTNER_BENEFITS.map((benefit, index) => (
              <div key={benefit.title} className="plain-card">
                <span className="card-code mono">0{index + 1}</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-tinted">
        <div className="container split-band">
          <div>
            <p className="kicker">Who We Support</p>
            <h2>Built for long-term vendor relationships.</h2>
            <ul className="plain-list spaced">
              <li>General restoration contractors needing overflow crews</li>
              <li>Insurance adjusters and managed-repair networks</li>
              <li>Residential and commercial property management firms</li>
              <li>Municipal, industrial, and commercial facility managers</li>
            </ul>
          </div>

          <div className="dispatch-box">
            <div className="dispatch-header">
              <span className="status-tag">VENDOR DESK</span>
              <span className="mono">{CONTACT_INFO.contactPerson}</span>
            </div>
            <h3>Set up a vendor call or test job.</h3>
            <p>
              Reach out directly to discuss rates, coverage radius, certificate
              details, and availability.
            </p>
            <div className="dispatch-actions">
              <Link
                to="/contact?service=Vendor%20%2F%20Subcontractor%20Partnership"
                className="btn btn-primary full"
              >
                Open Partnership Form
              </Link>
              <a
                href={getWhatsAppUrl(partnerMsg)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp full"
              >
                Message on WhatsApp
              </a>
              <a href={getSmsUrl(partnerMsg)} className="btn btn-outline full">
                Send SMS Text
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
