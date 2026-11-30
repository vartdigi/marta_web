import './MusicPage.css';
import { Link } from 'react-router-dom';
import Music from '../../components/Works/Music.jsx';
import { Video } from '../../components/Video/Video.jsx';
import { Repertoire } from '../../components/Repertoire/Repertoire.jsx';
import { CONTACT } from '../../data/site.js';
import { usePageMeta } from '../../hooks/usePageMeta.js';
import { useI18n } from '../../i18n/index.js';

export const MusicPage = () => {
  usePageMeta('music');
  const { t, path } = useI18n();
  const p = t.musicPage;

  return (
    <>
      <section className="section">
        <div className="container">
          <h1 className="section-title">{p.title}</h1>
          <p className="lead">{p.lead}</p>

          <div className="music-page__grid">
            <Music />

            <Repertoire />
          </div>
        </div>
      </section>

      <Video title={t.videos.title} />

      <section className="section">
        <div className="container music-page__cta">
          <p className="lead">{p.moreVideos}</p>
          <div className="btn-row">
            <a className="btn" href={CONTACT.youtube} target="_blank" rel="noopener noreferrer">
              YouTube
            </a>
            <a className="btn" href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <Link to={path('home', 'kontakt')} className="btn btn--solid">
              {t.common.book}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};
