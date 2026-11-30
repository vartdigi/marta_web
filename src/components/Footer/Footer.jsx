import './Footer.css';
import FooterPic from '../../../assets/Footer.webp';
import { FaEnvelope, FaInstagram, FaPhone } from 'react-icons/fa';
import { CONTACT } from '../../data/site.js';
import { useI18n } from '../../i18n/index.js';

export const Footer = () => {
  const { t } = useI18n();
  return (
    <footer id="contact" className="site-footer">
      {/* desktop: contacts lie in one row on the light bottom of the banner,
          under its baked-in text; on phones they follow below it */}
      <div className="footer__hero">
        <img
          className="footer__banner"
          src={FooterPic}
          width="1459"
          height="888"
          loading="lazy"
          alt={t.footer.bannerAlt}
        />
        <ul className="Info">
          <li className="item">
            <FaEnvelope className="icon" aria-hidden="true" />
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </li>
          <li className="item">
            <FaInstagram className="icon" aria-hidden="true" />
            <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer">
              {CONTACT.instagramHandle}
            </a>
          </li>
          <li className="item">
            <FaPhone className="icon" aria-hidden="true" />
            <a href={`tel:${CONTACT.phone}`}>{CONTACT.phoneDisplay}</a>
          </li>
        </ul>
      </div>

      <div className="footer__bar">
        <p className="footer-note">© {new Date().getFullYear()} Marta Duo</p>
      </div>
    </footer>
  );
};
