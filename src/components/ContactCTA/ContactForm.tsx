import { useState, type FormEvent } from 'react';
import { buildWhatsAppUrl, hasWhatsApp } from '../../lib/whatsapp';
import { site, whatsappNumber } from '../../config/site';

type Status = { tone: 'ok' | 'error'; message: string } | null;

const SUBJECTS = ['A new website', 'Automation', 'AI solutions', 'Something else'] as const;

interface Errors {
  name?: string;
  contact?: string;
  message?: string;
}

/**
 * A short enquiry form. It is deliberately not a backend: it validates in the browser and hands
 * the message to WhatsApp (the site's primary channel) or to the visitor's mail client. Nothing is
 * sent anywhere on its own, so the form works on any static host.
 */
const ContactForm = () => {
  const [name, setName] = useState('');
  const [business, setBusiness] = useState('');
  const [contact, setContact] = useState('');
  const [subject, setSubject] = useState<string>(SUBJECTS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>(null);

  const validate = (): Errors => {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = 'Please enter your name.';
    if (contact.trim().length < 5) next.contact = 'Please enter an email address or a phone number so we can reply.';
    if (message.trim().length < 10) next.message = 'Please tell us a little more, so we can answer properly.';
    return next;
  };

  const summary = () =>
    [
      `Name: ${name.trim()}`,
      business.trim() && `Business: ${business.trim()}`,
      `Reply to: ${contact.trim()}`,
      `About: ${subject}`,
      '',
      message.trim()
    ]
      .filter(Boolean)
      .join('\n');

  const sendToWhatsApp = (event: FormEvent) => {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus({ tone: 'error', message: 'Please check the fields marked below.' });
      return;
    }
    const url = buildWhatsAppUrl(summary(), whatsappNumber);
    if (!url) {
      setStatus({ tone: 'error', message: 'WhatsApp is not configured. Please use the email address below.' });
      return;
    }
    window.open(url, '_blank', 'noopener,noreferrer');
    setStatus({ tone: 'ok', message: 'WhatsApp opened with your message. Send it there and we will reply.' });
  };

  const sendToEmail = () => {
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length) {
      setStatus({ tone: 'error', message: 'Please check the fields marked below.' });
      return;
    }
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`${subject} — ${name.trim()}`)}&body=${encodeURIComponent(summary())}`;
    window.location.href = mailto;
    setStatus({ tone: 'ok', message: 'Your mail app opened with the message ready to send.' });
  };

  return (
    <form className="cta-form" onSubmit={sendToWhatsApp} noValidate>
      <p className="cta-form__title">Prefer to write it down?</p>

      <div className="cta-form__grid">
        <label className="field">
          <span className="field__label">Your name</span>
          <input
            className="field__input"
            type="text"
            name="name"
            autoComplete="name"
            value={name}
            onChange={event => setName(event.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? 'field-error-name' : undefined}
          />
          {errors.name && (
            <span className="field__error" id="field-error-name">
              {errors.name}
            </span>
          )}
        </label>

        <label className="field">
          <span className="field__label">Business name (optional)</span>
          <input
            className="field__input"
            type="text"
            name="business"
            autoComplete="organization"
            value={business}
            onChange={event => setBusiness(event.target.value)}
          />
        </label>

        <label className="field">
          <span className="field__label">Email or phone</span>
          <input
            className="field__input"
            type="text"
            name="contact"
            autoComplete="email"
            value={contact}
            onChange={event => setContact(event.target.value)}
            aria-invalid={errors.contact ? true : undefined}
            aria-describedby={errors.contact ? 'field-error-contact' : undefined}
          />
          {errors.contact && (
            <span className="field__error" id="field-error-contact">
              {errors.contact}
            </span>
          )}
        </label>

        <label className="field">
          <span className="field__label">What is it about?</span>
          <select
            className="field__input field__input--select"
            name="subject"
            value={subject}
            onChange={event => setSubject(event.target.value)}
          >
            {SUBJECTS.map(item => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="field field--wide">
        <span className="field__label">Your message</span>
        <textarea
          className="field__input field__input--area"
          name="message"
          rows={5}
          value={message}
          onChange={event => setMessage(event.target.value)}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? 'field-error-message' : undefined}
        />
        {errors.message && (
          <span className="field__error" id="field-error-message">
            {errors.message}
          </span>
        )}
      </label>

      <div className="cta-form__actions">
        {hasWhatsApp && (
          <button type="submit" className="btn btn--primary">
            Send on WhatsApp
          </button>
        )}
        <button type="button" className="btn btn--outline" onClick={sendToEmail}>
          Send by email
        </button>
      </div>

      <p className="cta-form__status" role="status" data-tone={status?.tone}>
        {status?.message ?? `Or write to ${site.email}.`}
      </p>
    </form>
  );
};

export default ContactForm;
