import './Kontakt.css';
import { useRef, useState } from 'react';
import { FaEnvelope, FaInstagram, FaPhone } from 'react-icons/fa';
import { CONTACT } from '../../data/site.js';
import { useI18n } from '../../i18n/index.js';

// PHP handler on the hosting (public/api/send-offer.php) – it e-mails the inquiry.
const FORM_ENDPOINT = '/api/send-offer.php';

// What the inquiry e-mail says – always Czech, whatever language the visitor
// sees. The labels are t.contact.eventOptions (same order).
const EVENT_VALUES = ['Svatba', 'Firemní akce', 'Koncert', 'Soukromá oslava', 'Jiné'];

export const Kontakt = () => {
  const { lang, t } = useI18n();
  const c = t.contact;
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [errorMessage, setErrorMessage] = useState('');
  // when the form was shown – the handler rejects implausibly fast (bot) submits
  const shownAt = useRef(Date.now());

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const payload = {
      ...Object.fromEntries(new FormData(form)),
      elapsed: Date.now() - shownAt.current,
      lang, // the handler answers in this language
    };

    setStatus('sending');
    setErrorMessage('');
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      // a non-JSON reply means the PHP handler isn't running (e.g. local dev)
      const result = await res.json().catch(() => null);
      if (!res.ok || !result?.success) {
        // 4xx = something the visitor can fix (validation, rate limit) – show it
        if (result?.message && res.status >= 400 && res.status < 500) {
          setErrorMessage(result.message);
        }
        setStatus('error');
        return;
      }
      form.reset();
      shownAt.current = Date.now();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="kontakt" className="kontakt section">
      <div className="container kontakt__grid">
        <div className="kontakt__intro">
          <h2 className="section-title">{c.title}</h2>
          <p className="lead">{c.lead}</p>
          <p className="kontakt__direct-title">{c.directTitle}</p>
          <ul className="kontakt__direct">
            <li>
              <FaEnvelope aria-hidden="true" />
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            </li>
            <li>
              <FaPhone aria-hidden="true" />
              <a href={`tel:${CONTACT.phone}`}>{CONTACT.phoneDisplay}</a>
            </li>
            <li>
              <FaInstagram aria-hidden="true" />
              <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
                {CONTACT.instagramHandle}
              </a>
            </li>
          </ul>
        </div>

        <form className="kontakt__form" onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="jmeno">{c.name} *</label>
            <input id="jmeno" name="jmeno" autoComplete="name" required />
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="email">{c.email} *</label>
              <input id="email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="field">
              <label htmlFor="telefon">{c.phone}</label>
              <input id="telefon" name="telefon" type="tel" autoComplete="tel" />
            </div>
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="typ">{c.eventType}</label>
              <select id="typ" name="typ" defaultValue="">
                <option value="" disabled>
                  {c.eventTypePlaceholder}
                </option>
                {EVENT_VALUES.map((value, index) => (
                  <option key={value} value={value}>
                    {c.eventOptions[index]}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="datum">{c.date}</label>
              <input id="datum" name="datum" type="date" />
            </div>
          </div>
          <div className="field">
            <label htmlFor="misto">{c.place}</label>
            <input id="misto" name="misto" />
          </div>
          <div className="field">
            <label htmlFor="zprava">{c.message} *</label>
            <textarea id="zprava" name="zprava" rows="5" required />
          </div>
          {/* honeypot – hidden from people, bots fill it in */}
          <input type="text" name="website" tabIndex="-1" autoComplete="off" className="visually-hidden" aria-hidden="true" />

          <button type="submit" className="btn btn--solid" disabled={status === 'sending'}>
            {status === 'sending' ? c.sending : c.submit}
          </button>

          <p className="kontakt__status" role="status">
            {status === 'sent' && c.sent}
            {status === 'error' && (errorMessage || c.error(CONTACT.email))}
          </p>
        </form>
      </div>
    </section>
  );
};
