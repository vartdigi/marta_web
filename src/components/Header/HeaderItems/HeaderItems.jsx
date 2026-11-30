import { Link, useLocation } from 'react-router-dom';
import { useI18n } from '../../../i18n/index.js';
import { pageFromPath } from '../../../i18n/routes.js';

// `key` is the label in the dictionaries (t.nav), `hash` a section of the page
const ITEMS = [
  { key: 'home', page: 'home', hash: 'hlavni' },
  { key: 'about', page: 'about' },
  { key: 'music', page: 'music' },
  { key: 'gallery', page: 'gallery' },
  { key: 'contact', page: 'home', hash: 'kontakt' },
];

export const HeaderItems = ({ onSelect }) => {
  const { pathname } = useLocation();
  const { t, path } = useI18n();
  const currentPage = pageFromPath(pathname);

  return (
    <>
      {ITEMS.map(({ key, page, hash }) => (
        <Link
          key={key}
          to={path(page, hash)}
          className="menu-item"
          aria-current={!hash && page === currentPage ? 'page' : undefined}
          onClick={onSelect}
        >
          {t.nav[key]}
        </Link>
      ))}
    </>
  );
};
