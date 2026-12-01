import './Kontakt.css';
import { useState } from 'react';
import { FaEnvelope, FaInstagram, FaPhone } from 'react-icons/fa';
import { CONTACT } from '../../data/site.js';
import { useI18n } from '../../i18n/index.js';

// The inquiry is handled by Netlify Forms, which e-mails it to Marta Duo (the
// address is set in the Netlify dashboard). Netlify learns about the form from
// the hidden static copy in src/index.html, not from React – the form name and
// every field name must be the same in both places.
const FORM_NAME = 'poptavka';

// What the inquiry e-mail says – always Czech, whatever language the visitor
// sees. The labels are t.contact.eventOptions (same order).
const EVENT_VALUES = ['Svatba', 'Firemní akce', 'Koncert', 'Soukromá oslava', 'Jiné'];

export const Kontakt = () => {
  const { lang, t } = useI18n();
  const c = t.contact;
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // 2026-06-12 -> 12. 6. 2026, the way Marta Duo reads it in the e-mail
    const [year, month, day] = String(data.get('datum') || '').split('-');
    const date = day ? `${Number(day)}. ${Number(month)}. ${year}` : '';
    data.set('datum', date);
    data.set('subject', ['Poptávka', data.get('typ') || 'akce', date].filter(Boolean).join(' – '));

    setStatus('sending');
    try {
      // Netlify accepts form posts on any page of the site, URL-encoded only
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data).toString(),
      });
      // not OK = the form isn't registered at Netlify (or this is local dev)
      if (!res.ok) {
        throw new Error(`Form submission failed: ${res.status}`);
      }
      form.reset();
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
          <input type="hidden" name="form-name" value={FORM_NAME} />
          {/* which language to answer in */}
          <input type="hidden" name="jazyk" value={lang === 'en' ? 'angličtina' : 'čeština'} />
          {/* honeypot – hidden from people, bots fill it in and Netlify drops the inquiry */}
          <input type="text" name="bot-field" tabIndex="-1" autoComplete="off" className="visually-hidden" aria-hidden="true" />

          <button type="submit" className="btn btn--solid" disabled={status === 'sending'}>
            {status === 'sending' ? c.sending : c.submit}
          </button>

          <p className="kontakt__status" role="status">
            {status === 'sent' && c.sent}
            {status === 'error' && c.error(CONTACT.email)}
          </p>
        </form>
      </div>
    </section>
  );
};
