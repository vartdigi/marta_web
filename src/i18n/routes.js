// Every page and its URL in each language. Czech is the default language and
// lives at the root; English lives under /en.

export const LANGS = ['cs', 'en'];
export const DEFAULT_LANG = 'cs';

export const ROUTES = {
  home: { cs: '/', en: '/en' },
  about: { cs: '/about', en: '/en/about' },
  music: { cs: '/music', en: '/en/music' },
  gallery: { cs: '/gallery', en: '/en/gallery' },
};

// Former Czech addresses – redirected so old links and bookmarks keep working.
export const LEGACY_ROUTES = {
  '/about-full': 'about',
  '/hudba': 'music',
  '/galerie': 'gallery',
};

// "/en/music/" -> "/en/music"
const normalize = (pathname) => pathname.replace(/\/+$/, '') || '/';

export const langFromPath = (pathname) => {
  const path = normalize(pathname);
  return path === '/en' || path.startsWith('/en/') ? 'en' : 'cs';
};

/** Page id ("home", "music", …) for a URL, or null when it isn't a known page. */
export const pageFromPath = (pathname) => {
  const path = normalize(pathname);
  const page = Object.keys(ROUTES).find((id) => LANGS.some((lang) => ROUTES[id][lang] === path));
  return page ?? null;
};

/** Link to a page in the given language, optionally to a section: pathFor('home', 'en', 'kontakt'). */
export const pathFor = (page, lang, hash) => `${ROUTES[page][lang]}${hash ? `#${hash}` : ''}`;

/** The same page in another language (the home page if the URL is unknown). */
export const switchLangPath = (pathname, lang) => ROUTES[pageFromPath(pathname) ?? 'home'][lang];
