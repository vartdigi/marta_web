import './Header.css';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { HeaderItems } from './HeaderItems/HeaderItems.jsx';
import { LangSwitch } from './LangSwitch.jsx';
import { useI18n } from '../../i18n/index.js';
import { pageFromPath } from '../../i18n/routes.js';
import menuIcon from '../../../assets/menu.png';
import closeIcon from '../../../assets/krizek.png';

export const Header = () => {
  const [menuOpened, setMenuOpened] = useState(false);
  const location = useLocation();
  const { t, path } = useI18n();
  const isHome = pageFromPath(location.pathname) === 'home';

  // close the mobile menu after every navigation
  useEffect(() => {
    setMenuOpened(false);
  }, [location.key]);

  useEffect(() => {
    if (!menuOpened) return;
    const onKey = (e) => e.key === 'Escape' && setMenuOpened(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpened]);

  return (
    <header className={`site-header ${isHome ? 'site-header--overlay' : ''}`}>
      <Link to={path('home')} className="site-logo" aria-label={t.header.logoLabel}>
        <span className="site-logo__marta">MARTA</span>
        <span className="site-logo__duo">duo</span>
      </Link>

      <nav className="navigation" aria-label={t.header.mainNav}>
        <HeaderItems />
      </nav>

      <LangSwitch />

      <button
        className="menu-icon-button"
        onClick={() => setMenuOpened((prev) => !prev)}
        aria-expanded={menuOpened}
        aria-controls="mobile-menu"
        aria-label={menuOpened ? t.header.closeMenu : t.header.openMenu}
      >
        <img src={menuOpened ? closeIcon : menuIcon} alt="" className="menu-icon" />
      </button>

      {menuOpened && (
        <nav id="mobile-menu" className="hamburger-menu" aria-label={t.header.mobileNav}>
          <HeaderItems onSelect={() => setMenuOpened(false)} />
        </nav>
      )}
    </header>
  );
};
