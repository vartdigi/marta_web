import './Galerie.css';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { GALLERY } from '../../data/site.js';
import { useI18n } from '../../i18n/index.js';

const useColumnCount = () => {
  const query = '(max-width: 700px)';
  const get = () => (window.matchMedia(query).matches ? 2 : 3);
  const [count, setCount] = useState(get);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setCount(get());
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);
  return count;
};

// Split the images, in order, into `count` columns of roughly equal height
// (top-down per column, like CSS columns – but identical in every browser).
const splitIntoColumns = (images, count) => {
  const GAP = 0.04; // gap between photos, relative to column width
  const heights = images.map((img) => img.h / img.w + GAP);
  const columns = [];
  let i = 0;
  for (let c = 0; c < count; c++) {
    const remaining = heights.slice(i).reduce((a, b) => a + b, 0);
    const target = remaining / (count - c);
    const col = [];
    let sum = 0;
    while (i < images.length) {
      const isLast = c === count - 1;
      const next = sum + heights[i];
      if (!isLast && col.length && Math.abs(next - target) > Math.abs(sum - target)) break;
      col.push({ ...images[i], index: i });
      sum = next;
      i++;
    }
    columns.push(col);
  }
  return columns;
};

export const GalleryGrid = ({ images }) => {
  const count = useColumnCount();
  const { t } = useI18n();
  return (
    <div className="gallery-grid">
      {splitIntoColumns(images, count).map((column, c) => (
        <div className="gallery-column" key={c}>
          {column.map((img) => (
            <div className="gallery-item" key={img.src}>
              <img
                src={img.src}
                width={img.w}
                height={img.h}
                loading="lazy"
                decoding="async"
                alt={t.gallery.photoAlt(img.index + 1)}
              />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

// Home page preview – the full set lives on the gallery page
export const Galerie = () => {
  const { t, path } = useI18n();
  return (
    <section id="galerie" className="galerie section">
      <div className="container">
        <h2 className="section-title">{t.gallery.title}</h2>
        <GalleryGrid images={GALLERY.slice(0, 7)} />
        <div className="more-photos-btn-wrapper">
          <Link to={path('gallery')} className="btn">
            {t.gallery.more}
          </Link>
        </div>
      </div>
    </section>
  );
};
