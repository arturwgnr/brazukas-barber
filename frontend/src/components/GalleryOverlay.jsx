import { useEffect, useRef } from 'react';
import Icon from './Icon';
import { useLang } from '../hooks/useLang';
import { lockScroll, trapFocus } from '../utils/scrollLock';

// Full-screen gallery with every photo in a responsive grid.
// Clicking a photo opens the lightbox on top of it (Gallery.jsx owns that state).
export default function GalleryOverlay({ photos, onClose, onOpenPhoto, lightboxOpen }) {
  const { t } = useLang();
  const ref = useRef(null);
  const closeRef = useRef(null);
  const lightboxOpenRef = useRef(lightboxOpen);
  lightboxOpenRef.current = lightboxOpen;

  useEffect(() => lockScroll(), []);
  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (lightboxOpenRef.current) return; // the lightbox handles its own keys
      if (e.key === 'Escape') onClose();
      else trapFocus(ref.current, e);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      ref={ref}
      className="gallery-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gallery-overlay-title"
      aria-hidden={lightboxOpen || undefined}
    >
      <header className="gallery-overlay__bar">
        <h2 id="gallery-overlay-title" className="gallery-overlay__title">
          {t('gallery.allTitle')} <span>({photos.length})</span>
        </h2>
        <button ref={closeRef} type="button" className="gallery-overlay__close" onClick={onClose} aria-label={t('gallery.close')}>
          <Icon name="close" size={24} />
        </button>
      </header>

      <ul className="gallery-overlay__grid">
        {photos.map((p, i) => (
          <li key={p.name} className="gallery-overlay__item" style={{ '--i': i % 4 }}>
            <button
              type="button"
              className="gallery-overlay__btn"
              onClick={() => onOpenPhoto(i)}
              aria-label={t('gallery.open', { n: i + 1 })}
              style={{ ...(p.scale && { '--scale': p.scale }), ...(p.focus && { '--focus': p.focus }) }}
            >
              <img
                src={p.src}
                alt=""
                loading="lazy"
                decoding="async"
                onLoad={(e) => e.currentTarget.classList.add('is-loaded')}
              />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
