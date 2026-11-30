import React from 'react';
import './AboutFull.css';
import Vart from '../../../assets/varta.webp';
import Majka from '../../../assets/Majka.webp';
import { usePageMeta } from '../../hooks/usePageMeta.js';
import { useI18n } from '../../i18n/index.js';

export const AboutFull = () => {
  usePageMeta('about');
  const { t } = useI18n();
  const { vartui, maria } = t.aboutFull;

  return (
    <section id="aboutFull" className="container section">
      <h1 className="section-title">{t.aboutFull.title}</h1>
      <div className="Secondtext">
        <p>
          {t.about.intro} {t.about.introEnd}
        </p>
      </div>
      <div className="members">
        <div className="member">
          <img className="Vart" src={Vart} width="533" height="800" alt={vartui.photoAlt} />
          <h2>Vartui Bartoníček</h2>
          {vartui.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="member">
          <img className="Majka" src={Majka} width="533" height="800" alt={maria.photoAlt} />
          <h2>Mária Szaniszló</h2>
          {maria.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
};
