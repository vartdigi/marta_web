import { Fragment } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useI18n } from '../../i18n/index.js';
import { LANGS, switchLangPath } from '../../i18n/routes.js';

const LABELS = {
  cs: { flag: '🇨🇿', name: 'Česky' },
  en: { flag: '🇬🇧', name: 'English' },
};

// "🇨🇿 / 🇬🇧" – the other language links to the same page in that language
export const LangSwitch = () => {
  const { pathname } = useLocation();
  const { lang, t } = useI18n();

  return (
    <div className="lang-switch" role="group" aria-label={t.header.language}>
      {LANGS.map((code, index) => (
        <Fragment key={code}>
          {index > 0 && <span aria-hidden="true">/</span>}
          {code === lang ? (
            <span
              className="lang-switch__current"
              role="img"
              aria-label={LABELS[code].name}
              lang={code}
              title={LABELS[code].name}
              aria-current="true"
            >
              {LABELS[code].flag}
            </span>
          ) : (
            // keep the visitor where they were on the page instead of jumping to the top
            <Link
              to={switchLangPath(pathname, code)}
              lang={code}
              hrefLang={code}
              title={LABELS[code].name}
              aria-label={LABELS[code].name}
              preventScrollReset
            >
              {LABELS[code].flag}
            </Link>
          )}
        </Fragment>
      ))}
    </div>
  );
};
