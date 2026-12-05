import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CONTACT_INFO,
  SERVICE_OPTIONS,
  URGENCY_OPTIONS
} from '../data/siteData';
import {
  buildBookingMessage,
  getEmailUrl,
  getSmsUrl,
  getWhatsAppUrl
} from '../utils/messaging';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const initialService = searchParams.get('service');

  const [formData, setFormData] = useState({
    name: '',
    company: '',
    contact: '',
    serviceType:
      initialService && SERVICE_OPTIONS.includes(initialService)
        ? initialService
        : SERVICE_OPTIONS[0],
    urgency: URGENCY_OPTIONS[0],
    location: '',
    message: ''
  });

  const [statusNote, setStatusNote] = useState('');
  const [errorNote, setErrorNote] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialService && SERVICE_OPTIONS.includes(initialService)) {
      setFormData((prev) => ({ ...prev, serviceType: initialService }));
    }
  }, [initialService]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorNote) setErrorNote('');
  };

  const validateForm = () => {
    if (!formData.name.trim() || !formData.contact.trim() || !formData.message.trim()) {
      setErrorNote('Please fill in your Name, Phone/Email, and Job Details first.');
      return false;
    }
    setErrorNote('');
    return true;
  };

  const handleSendEmail = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const subject = `Service Booking (${formData.serviceType}) — ${formData.name.trim()}`;
    const body = buildBookingMessage(formData);
    setStatusNote(
      'Opening your email app (Outlook / Mail) with the booking details pre-filled. Press Send there to complete.'
    );
    window.location.href = getEmailUrl(subject, body);
  };

  const handleSendSms = () => {
    if (!validateForm()) return;

    const body = buildBookingMessage(formData);
    setStatusNote(
      'Opening your SMS / Messages app with the booking details pre-filled. Tap Send to dispatch.'
    );
    window.location.href = getSmsUrl(body);
  };

  const handleSendWhatsApp = () => {
    if (!validateForm()) return;

    const body = buildBookingMessage(formData);
    setStatusNote(
      'Opening WhatsApp with your booking details pre-filled. Tap Send inside WhatsApp.'
    );
    window.open(getWhatsAppUrl(body), '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    if (!validateForm()) return;
    try {
      await navigator.clipboard.writeText(buildBookingMessage(formData));
      setCopied(true);
      setStatusNote(
        `Booking summary copied to clipboard. You can paste it into a text, WhatsApp, or email to ${CONTACT_INFO.email}.`
      );
      setTimeout(() => setCopied(false), 3000);
    } catch {
      setStatusNote('Unable to copy automatically. Please use SMS, WhatsApp, or Email.');
    }
  };

  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="kicker">Contact &amp; Booking</p>
          <h1>Request Service or Dispatch</h1>
          <p className="page-lead">
            Fill out the details below and choose how you want to send them—via
            <strong> Text Message (SMS)</strong>, <strong>WhatsApp</strong>, or{' '}
            <strong>Email (Outlook)</strong>. On mobile, your messaging app will
            open with everything pre-filled.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="container contact-layout">
          <aside className="contact-sidebar">
            <div className="plain-card">
              <p className="kicker">Direct Contact</p>
              <h3>{CONTACT_INFO.contactPerson}</h3>
              <p className="contact-line">
                <span>Phone / SMS / WhatsApp</span>
                <a href={CONTACT_INFO.phoneHref} className="mono">
                  {CONTACT_INFO.phoneDisplay}
                </a>
              </p>
              <p className="contact-line">
                <span>Email</span>
                <a href={CONTACT_INFO.emailHref}>{CONTACT_INFO.email}</a>
              </p>
              <p className="contact-line">
                <span>Service Area</span>
                <strong>{CONTACT_INFO.serviceAreaLine}</strong>
              </p>
            </div>

            <div className="plain-card">
              <h4>Fastest option on mobile?</h4>
              <p className="small-copy">
                For active water leaks, fire damage, or urgent trauma scenes,
                call directly or use the <strong>Send via Text (SMS)</strong> or{' '}
                <strong>Send via WhatsApp</strong> buttons beside the form.
              </p>
              <a href={CONTACT_INFO.phoneHref} className="btn btn-emergency full">
                Call {CONTACT_INFO.phoneDisplay} Now
              </a>
            </div>
          </aside>

          <form className="booking-form" onSubmit={handleSendEmail} noValidate>
            <div className="form-row-2">
              <label>
                Your Name *
                <input
                  required
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Full name"
                />
              </label>

              <label>
                Company / Organization (Optional)
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="Restoration firm, property mgmt, etc."
                />
              </label>
            </div>

            <div className="form-row-2">
              <label>
                Phone Number or Email *
                <input
                  required
                  type="text"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  placeholder="Best way to reach you"
                />
              </label>

              <label>
                Job Location / Area
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Grande Prairie, Clairmont, Sexsmith"
                />
              </label>
            </div>

            <div className="form-row-2">
              <label>
                Service Needed
                <select
                  name="serviceType"
                  value={formData.serviceType}
                  onChange={handleChange}
                >
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Urgency
                <select
                  name="urgency"
                  value={formData.urgency}
                  onChange={handleChange}
                >
                  {URGENCY_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label>
              Job or Partnership Details *
              <textarea
                required
                rows="5"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Briefly describe the situation, access notes, or subcontractor scope..."
              />
            </label>

            {errorNote && (
              <p className="form-feedback error" role="alert">
                {errorNote}
              </p>
            )}

            <div className="send-channel-box">
              <span className="send-label">Choose how to send this booking:</span>
              <div className="send-buttons">
                <button
                  type="button"
                  className="btn btn-whatsapp"
                  onClick={handleSendWhatsApp}
                >
                  Send via WhatsApp
                </button>
                <button
                  type="button"
                  className="btn btn-sms"
                  onClick={handleSendSms}
                >
                  Send via Text (SMS)
                </button>
                <button type="submit" className="btn btn-primary">
                  Send via Email (Outlook)
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={handleCopy}
                >
                  {copied ? 'Copied!' : 'Copy Summary'}
                </button>
              </div>
            </div>

            {statusNote && (
              <p className="form-feedback info" role="status" aria-live="polite">
                {statusNote}
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
