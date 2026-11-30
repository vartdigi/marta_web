import './Akce.css';
import { Link } from 'react-router-dom';
import { CONTACT, UPCOMING_EVENTS } from '../../data/site.js';
import { localize, useI18n } from '../../i18n/index.js';

const formatDate = (iso, locale) =>
  new Date(iso).toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });

export const Akce = () => {
  const { lang, t, path } = useI18n();
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = UPCOMING_EVENTS.filter((e) => e.date >= today).sort((a, b) =>
    a.date.localeCompare(b.date),
  );

  return (
    <section id="akce" className="akce section">
      <div className="container">
        <h2 className="section-title">{t.events.title}</h2>
        <p className="lead">{t.events.lead}</p>

        <ul className="akce__types">
          {t.events.types.map((type) => (
            <li key={type.title} className="akce__card">
              <h3>{type.title}</h3>
              <p>{type.text}</p>
            </li>
          ))}
        </ul>

        <div className="akce__upcoming">
          <h3>{t.events.upcomingTitle}</h3>
          {upcoming.length > 0 ? (
            <ul className="akce__list">
              {upcoming.map((event, index) => (
                <li key={`${event.date}-${index}`}>
                  <time dateTime={event.date}>{formatDate(event.date, t.events.dateLocale)}</time>
                  <span className="akce__event">{localize(event.title, lang)}</span>
                  {event.place && <span className="akce__place">{localize(event.place, lang)}</span>}
                </li>
              ))}
            </ul>
          ) : (
            <p>{t.events.upcomingEmpty}</p>
          )}
          <div className="btn-row">
            <Link to={path('home', 'kontakt')} className="btn btn--solid">
              {t.events.cta}
            </Link>
            <a className="btn" href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
