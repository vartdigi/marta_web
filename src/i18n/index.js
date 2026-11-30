import { useLocation } from 'react-router-dom';
import cs from './cs.js';
import en from './en.js';
import { DEFAULT_LANG, langFromPath, pathFor } from './routes.js';

export const DICTIONARIES = { cs, en };

/**
 * The language is decided by the URL alone (/en/… is English, the rest Czech).
 *
 *   const { lang, t, path } = useI18n();
 *   t.nav.music               // text in the current language
 *   path('home', 'kontakt')   // link that stays in the current language
 */
export const useI18n = () => {
  const lang = langFromPath(useLocation().pathname);
  return {
    lang,
    t: DICTIONARIES[lang],
    path: (page, hash) => pathFor(page, lang, hash),
  };
};

/**
 * Values in data/site.js are either one string for both languages, or
 * { cs: '…', en: '…' } when they differ.
 */
export const localize = (value, lang) =>
  value && typeof value === 'object' ? value[lang] ?? value[DEFAULT_LANG] : value;
