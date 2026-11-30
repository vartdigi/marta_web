import './Main_page.css';
import hero from '../../../assets/HlavniFotka.webp';
import heroSmall from '../../../assets/HlavniFotka-1200.webp';
import { useI18n } from '../../i18n/index.js';

export const Main_page = () => {
  const { t } = useI18n();
  return (
    <section id="hlavni" className="hero">
      <div className="hero__title">
        <h1 className="hero__logo">
          <span className="hero__marta">MARTA</span>
          <span className="hero__stin" aria-hidden="true" />
          <span className="hero__duo">duo</span>
        </h1>
        <p className="hero__tagline">{t.hero.tagline}</p>
      </div>

      <div className="hero__photo">
        <img
          src={hero}
          srcSet={`${heroSmall} 1200w, ${hero} 2400w`}
          sizes="100vw"
          width="2400"
          height="1600"
          fetchpriority="high"
          alt={t.hero.photoAlt}
        />
        <blockquote className="hero__quote">
          <p>„Creativity is intelligence having fun.“</p>
          <cite>– Albert Einstein</cite>
        </blockquote>
      </div>
    </section>
  );
};
