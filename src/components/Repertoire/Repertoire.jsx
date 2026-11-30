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
        // opens the PDF in a new tab, so visitors can browse it without downloading
        <a className="btn btn--solid" href={repertoirePdf} target="_blank" rel="noopener noreferrer">
          {p.repertoireView}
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
