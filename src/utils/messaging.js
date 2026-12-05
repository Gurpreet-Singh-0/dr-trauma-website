import { CONTACT_INFO } from '../data/siteData';

/**
 * Formats a clean, plain-text booking message for SMS, WhatsApp, or Email.
 */
export function buildBookingMessage(data) {
  const lines = [
    'Service Request — Dr. Trauma Cleanup Services',
    `Name: ${data.name?.trim() || 'Not provided'}`,
    data.company?.trim() ? `Company: ${data.company.trim()}` : null,
    `Contact: ${data.contact?.trim() || 'Not provided'}`,
    `Service: ${data.serviceType || 'Emergency / General Dispatch'}`,
    data.urgency ? `Urgency: ${data.urgency}` : null,
    data.location?.trim() ? `Location: ${data.location.trim()}` : null,
    '',
    'Details:',
    data.message?.trim() || 'Please call me back regarding a cleanup job.'
  ];
  return lines.filter((line) => line !== null).join('\n');
}

/**
 * Builds a cross-platform SMS URI (handles iOS vs Android separator difference).
 */
export function getSmsUrl(messageText) {
  const encoded = encodeURIComponent(messageText);
  const isIOS =
    typeof navigator !== 'undefined' &&
    /iPad|iPhone|iPod/i.test(navigator.userAgent);
  const separator = isIOS ? '&' : '?';
  return `sms:${CONTACT_INFO.phoneRaw}${separator}body=${encoded}`;
}

/**
 * Builds a WhatsApp Click-to-Chat URL (works on mobile app & desktop web).
 */
export function getWhatsAppUrl(messageText) {
  const encoded = encodeURIComponent(messageText);
  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encoded}`;
}

/**
 * Builds a mailto: URL for Outlook / default email client.
 */
export function getEmailUrl(subjectText, messageText) {
  const subject = encodeURIComponent(subjectText);
  const body = encodeURIComponent(messageText);
  return `${CONTACT_INFO.emailHref}?subject=${subject}&body=${body}`;
}
