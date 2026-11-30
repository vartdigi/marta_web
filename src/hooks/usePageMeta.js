import { useEffect } from 'react';
import { useI18n } from '../i18n/index.js';
import { DEFAULT_LANG, LANGS, ROUTES } from '../i18n/routes.js';

// <link rel="alternate" hreflang="…"> tells search engines that the Czech and
// the English URL are the same page in two languages.
const setAlternate = (hreflang, path) => {
  let link = document.head.querySelector(`link[rel="alternate"][hreflang="${hreflang}"]`);
  if (!link) {
    link = document.createElement('link');
    link.rel = 'alternate';
    link.hreflang = hreflang;
    document.head.append(link);
  }
  link.href = window.location.origin + path;
};

/** Keeps the tab title, <html lang>, meta description and hreflang links in sync with the page. */
export const usePageMeta = (page) => {
  const { lang, t } = useI18n();

  useEffect(() => {
    const title = t.meta.titles[page];
    document.title = title ? `${title} | Marta Duo` : t.meta.defaultTitle;
    document.documentElement.lang = lang;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description);

    LANGS.forEach((code) => setAlternate(code, ROUTES[page][code]));
    setAlternate('x-default', ROUTES[page][DEFAULT_LANG]);
  }, [page, lang, t]);
};
