import React from 'react';
import { Link } from 'react-router-dom';
import { CONTACT_INFO, CORE_PRINCIPLES } from '../data/siteData';

export default function AboutPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="kicker">About Dr. Trauma Cleanup Services</p>
          <h1>Professional. Discreet. Ready When the Situation Isn&apos;t.</h1>
          <p className="page-lead">
            Locally based in Grande Prairie, Alberta, providing dependable
            specialty cleanup and restoration field support across the Peace
            Region.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="container split-band">
          <div>
            <h2>Why we do this work</h2>
            <p className="body-copy">
              Property damage and trauma situations rarely happen at a convenient
              hour. Whether a building has taken on water, suffered fire and
              smoke damage, or requires sensitive biohazard remediation, our job
              is to arrive prepared, control the scene safely, and move the
              property back toward normal use.
            </p>
            <p className="body-copy">
              We operate without unnecessary red tape: one local point of
              contact, clear communication from arrival to sign-off, and proper
              documentation for homeowners, property managers, and insurers.
            </p>
          </div>

          <div className="credential-card">
            <p className="kicker">Industry Qualification</p>
            <h3>IICRC Trauma &amp; Crime Scene</h3>
            <p>
              Dakshit Dakshit is shown on the provided IICRC certificate as a
              registrant in good standing, qualified by service and examination
              in Trauma &amp; Crime Scene.
            </p>
            <p className="mono small-meta">
              Certificate expiration shown: October 31, 2026
            </p>
          </div>
        </div>
      </section>

      <section className="band band-tinted">
        <div className="container">
          <div className="band-header">
            <p className="kicker">Operating Principles</p>
            <h2>What you can expect on every job.</h2>
          </div>

          <div className="grid-2">
            {CORE_PRINCIPLES.map((item, idx) => (
              <div key={item.title} className="plain-card">
                <span className="card-code mono">0{idx + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="container cta-inline">
          <div>
            <p className="kicker">Service Area</p>
            <h2>{CONTACT_INFO.serviceAreaLine}</h2>
            <p className="body-copy">
              Based in Grande Prairie with response coverage across surrounding
              Peace Region communities.
            </p>
          </div>
          <Link to="/contact" className="btn btn-primary">
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
