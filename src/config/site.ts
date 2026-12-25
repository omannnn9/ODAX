/**
 * Site-wide content and contact configuration.
 *
 * The WhatsApp number is read from VITE_WHATSAPP_NUMBER, set in `.env` (committed, because the
 * number is published on the site) and overridable in `.env.local`. The email address is the one
 * printed on the ODAX business card.
 */

export const site = {
  name: 'ODAX',
  tagline: 'Optimize. Digitalize. Automate. Execute.',
  location: 'Mauritius',
  email: 'odax.mauritius@gmail.com'
} as const;

export const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' }
] as const;

/** Digits only, international format without "+" (e.g. 230XXXXXXXX). Empty when not configured. */
export const whatsappNumber = (import.meta.env.VITE_WHATSAPP_NUMBER ?? '').replace(/\D/g, '');

/** Human-readable form, e.g. "+230 5908 4943" for a Mauritian mobile number. */
export const whatsappDisplay = /^230\d{8}$/.test(whatsappNumber)
  ? `+230 ${whatsappNumber.slice(3, 7)} ${whatsappNumber.slice(7)}`
  : whatsappNumber && `+${whatsappNumber}`;

// Prefilled WhatsApp messages; the visitor can edit them before sending.
export const whatsappMessages = {
  general: 'Hello ODAX. I would like to discuss a project for my business.',
  website: 'Hello ODAX. I would like to discuss a website for my business.',
  automation: 'Hello ODAX. I would like to discuss automating part of my business.',
  ai: 'Hello ODAX. I would like to discuss an AI solution for my business.'
} as const;

export type WhatsAppIntent = keyof typeof whatsappMessages;
