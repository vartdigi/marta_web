import React, { useEffect, useRef, useState } from 'react';
import './Works.css';
import Follow from '../../../assets/Follow.webp';
import duoPhoto from '../../../assets/naseFotka.webp';
import Music from './Music.jsx';
import { CONTACT, TRACKS } from '../../data/site.js';
import { useI18n } from '../../i18n/index.js';

export const Works = () => {
  const { t } = useI18n();
  const fotkaRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = fotkaRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="works-section">
      <div className="firstblock">
        <p className="text-left">{t.works.intro}</p>
        {/* observe the static wrapper – the sliding link starts off-screen */}
        <div ref={fotkaRef}>
          <a
            href={CONTACT.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className={`image-right ${isVisible ? 'visible' : ''}`}
          >
            <img
              src={Follow}
              width="1000"
              height="869"
              loading="lazy"
              alt={t.works.followAlt(CONTACT.instagramHandle)}
            />
          </a>
        </div>
      </div>

      <div className="music-photo-row">
        <Music tracks={TRACKS.slice(0, 3)} showMore />
        {/* the repertoire card lives on the music page; here the photo gets the room */}
        <img
          className="music-photo"
          src={duoPhoto}
          width="472"
          height="708"
          loading="lazy"
          alt={t.works.photoAlt}
        />
      </div>
    </section>
  );
};
