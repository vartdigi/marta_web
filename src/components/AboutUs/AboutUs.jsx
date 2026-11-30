import './AboutUs.css';
import Onas from '../../../assets/Onas.webp';
import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n/index.js';

export const AboutUs = () => {
  const { t, path } = useI18n();
  return (
    <section id="aboutus" className="about">
      <div className="about__photo">
        <img
          src={Onas}
          width="1600"
          height="1067"
          loading="lazy"
          alt={t.about.photoAlt}
        />
      </div>
      <div className="about__text">
        <h2 className="about__title">{t.about.title}</h2>
        <p>
          {t.about.intro}{' '}
          <Link to={path('about')} className="read-more">
            {t.about.readMore}
          </Link>
        </p>
      </div>
    </section>
  );
};
