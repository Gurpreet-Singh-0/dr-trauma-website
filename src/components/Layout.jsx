import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { CONTACT_INFO, NAV_ITEMS } from '../data/siteData';
import { getSmsUrl, getWhatsAppUrl } from '../utils/messaging';

export default function Layout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const quickMessage =
    'Hi Dakshit, I need assistance from Dr. Trauma Cleanup Services.';

  return (
    <div className="site-shell">
      {/* Top Utility Bar */}
      <div className="utility-bar">
        <div className="container utility-inner">
          <span>{CONTACT_INFO.serviceAreaLine} • IICRC Trauma &amp; Crime Scene</span>
          <div className="utility-links">
            <a href={CONTACT_INFO.phoneHref}>
              24/7 Dispatch: <strong>{CONTACT_INFO.phoneDisplay}</strong>
            </a>
            <span className="sep" aria-hidden="true">|</span>
            <a href={getSmsUrl(quickMessage)}>Text / SMS</a>
            <span className="sep" aria-hidden="true">|</span>
            <a
              href={getWhatsAppUrl(quickMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand">
            <span className="brand-box" aria-hidden="true">DT</span>
            <span className="brand-text">
              <strong>{CONTACT_INFO.brandName}</strong>
              <small>{CONTACT_INFO.subtitle}</small>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  isActive ? 'nav-link active' : 'nav-link'
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a href={CONTACT_INFO.phoneHref} className="btn btn-emergency btn-sm">
              Call {CONTACT_INFO.phoneDisplay}
            </a>
          </nav>

          <button
            type="button"
            className="menu-btn"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? 'Close ✕' : 'Menu ☰'}
          </button>
        </div>

        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile Navigation">
            <div className="container mobile-nav-inner">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    isActive ? 'mobile-link active' : 'mobile-link'
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mobile-nav-actions">
                <a href={CONTACT_INFO.phoneHref} className="btn btn-emergency">
                  Call {CONTACT_INFO.phoneDisplay}
                </a>
                <a href={getSmsUrl(quickMessage)} className="btn btn-outline">
                  Send Text (SMS)
                </a>
                <a
                  href={getWhatsAppUrl(quickMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>

      {/* Page Content */}
      <main className="main-content">{children}</main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-col">
            <div className="footer-brand">
              <span className="brand-box inverse" aria-hidden="true">DT</span>
              <div>
                <strong>{CONTACT_INFO.brandName}</strong>
                <small>{CONTACT_INFO.subtitle}</small>
              </div>
            </div>
            <p className="footer-desc">
              Emergency water mitigation, fire &amp; smoke cleanup, trauma &amp;
              biohazard remediation, and restoration subcontractor support in{' '}
              {CONTACT_INFO.serviceAreaLine}.
            </p>
          </div>

          <div className="footer-col">
            <h4>Navigation</h4>
            <ul className="footer-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link to={item.path}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Direct Dispatch</h4>
            <ul className="footer-contact">
              <li>
                <strong>{CONTACT_INFO.contactPerson}</strong>
              </li>
              <li>
                Phone:{' '}
                <a href={CONTACT_INFO.phoneHref}>{CONTACT_INFO.phoneDisplay}</a>
              </li>
              <li>
                Email:{' '}
                <a href={CONTACT_INFO.emailHref}>{CONTACT_INFO.email}</a>
              </li>
              <li>
                Messaging:{' '}
                <a href={getSmsUrl(quickMessage)}>SMS Text</a> •{' '}
                <a
                  href={getWhatsAppUrl(quickMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container footer-bottom-inner">
            <span>
              © {new Date().getFullYear()} {CONTACT_INFO.brandName}. All rights
              reserved.
            </span>
            <span>{CONTACT_INFO.city} • {CONTACT_INFO.region}</span>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile Action Bar (shows only on mobile screens) */}
      <div className="mobile-sticky-bar" role="region" aria-label="Quick Contact Actions">
        <a href={CONTACT_INFO.phoneHref} className="sticky-action call">
          Call
        </a>
        <a href={getSmsUrl(quickMessage)} className="sticky-action sms">
          Text / SMS
        </a>
        <a
          href={getWhatsAppUrl(quickMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="sticky-action wa"
        >
          WhatsApp
        </a>
        <Link to="/contact" className="sticky-action book">
          Book
        </Link>
      </div>
    </div>
  );
}
