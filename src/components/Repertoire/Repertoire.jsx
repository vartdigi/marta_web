import './Repertoire.css';
import { Link } from 'react-router-dom';
import { REPERTOIRE_PDF } from '../../data/site.js';
import { localize, useI18n } from '../../i18n/index.js';

export const Repertoire = () => {
  const { lang, t, path } = useI18n();
  const p = t.musicPage;
  const repertoirePdf = localize(REPERTOIRE_PDF, lang);

  return (
    <aside className="repertoar">
      <h2>{p.repertoireTitle}</h2>
      <p>{p.repertoireText}</p>
      {repertoirePdf ? (
        <a className="btn btn--solid" href={repertoirePdf} download>
          {p.repertoireDownload}
        </a>
      ) : (
        <>
          <p>{p.repertoireByEmail}</p>
          <Link to={path('home', 'kontakt')} className="btn btn--solid">
            {p.repertoireRequest}
          </Link>
        </>
      )}
    </aside>
  );
};
