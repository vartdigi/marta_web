import './Video.css';
import { CONTACT, VIDEOS } from '../../data/site.js';
import { localize, useI18n } from '../../i18n/index.js';

// `channelLink` adds a button to the YouTube channel under the videos
export const Video = ({ title, channelLink = false }) => {
  const { lang, t } = useI18n();
  return (
    <section className="videos-section">
      <div className="container">
        {title && <h2 className="section-title">{title}</h2>}
        <div className="videos-wrapper">
          {VIDEOS.map((video) => (
            <div className="video-box" key={video.id}>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                title={localize(video.title, lang)}
                loading="lazy"
                allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          ))}
        </div>
        {channelLink && (
          <div className="videos-more">
            <a className="btn" href={CONTACT.youtube} target="_blank" rel="noopener noreferrer">
              {t.videos.more}
            </a>
          </div>
        )}
      </div>
    </section>
  );
};
