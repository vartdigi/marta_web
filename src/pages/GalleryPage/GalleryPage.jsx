import { Link } from 'react-router-dom';
import { GalleryGrid } from '../../components/Galerie/Galerie.jsx';
import '../../components/Galerie/Galerie.css';
import { GALLERY } from '../../data/site.js';
import { usePageMeta } from '../../hooks/usePageMeta.js';
import { useI18n } from '../../i18n/index.js';

export const GalleryPage = () => {
  usePageMeta('gallery');
  const { t, path } = useI18n();

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">{t.gallery.title}</h1>
        <p className="lead">{t.gallery.lead}</p>
        <GalleryGrid images={GALLERY} />
        <div className="more-photos-btn-wrapper btn-row gallery-page__cta">
          <Link to={path('home', 'kontakt')} className="btn btn--solid">
            {t.common.book}
          </Link>
        </div>
      </div>
    </section>
  );
};
