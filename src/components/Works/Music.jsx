import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import './Music.css';
import Marta from '../../../assets/marta.webp';
import { TRACKS } from '../../data/site.js';
import { localize, useI18n } from '../../i18n/index.js';

const Music = ({ tracks = TRACKS, showMore = false }) => {
  const { lang, t, path } = useI18n();
  const audioRef = useRef(null);
  // first track is pre-selected (player visible) but only plays on a click
  const [currentIndex, setCurrentIndex] = useState(0);
  const current = tracks[currentIndex];
  // React only sets the initial src; after that the click handler owns it.
  // (Re-setting the src attribute on re-render would restart loading.)
  const initialSrc = useRef(tracks[0]?.src).current;

  // One <audio> element for all tracks, and src + play() happen right inside
  // the click. Swapping in a new element and playing it later (from an effect)
  // isn't treated as user-initiated by Safari: the controls show "playing"
  // but nothing starts.
  const pickTrack = (index) => {
    setCurrentIndex(index);
    const audio = audioRef.current;
    if (!audio) return;
    if (index !== currentIndex) {
      audio.src = tracks[index].src;
      audio.load();
    }
    audio.play().catch(() => {});
  };

  return (
    <div className="music-container">
      {current && (
        <div className="main-player">
          <img src={Marta} alt="" className="album-photo" width="100" height="100" />
          <div className="player-details">
            <h3>{localize(current.title, lang)}</h3>
            <p className="band-name">Marta Duo</p>
            <audio ref={audioRef} controls preload="none" src={initialSrc}>
              {t.player.unsupported}
            </audio>
          </div>
        </div>
      )}

      <ol className="track-list">
        {tracks.map((track, index) => (
          <li key={track.src}>
            <button
              type="button"
              className={`track-item ${index === currentIndex ? 'active' : ''}`}
              aria-pressed={index === currentIndex}
              onClick={() => pickTrack(index)}
            >
              <span className="track-number">{index + 1}.</span>
              <span className="track-title">{localize(track.title, lang)}</span>
              <span className="play-button" aria-hidden="true">
                ▶
              </span>
            </button>
          </li>
        ))}
      </ol>

      {showMore && (
        <Link to={path('music')} className="btn more-music-btn">
          {t.player.more}
        </Link>
      )}
    </div>
  );
};

export default Music;
