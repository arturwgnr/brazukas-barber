import { useCallback, useEffect, useRef } from 'react';
import Icon from './Icon';
import { useLang } from '../hooks/useLang';
import { lockScroll } from '../utils/scrollLock';

export default function Lightbox({ photos, index, onClose, onChange }) {
  const { t } = useLang();
  const closeRef = useRef(null);
  const total = photos.length;

  const go = useCallback((step) => onChange((index + step + total) % total), [index, total, onChange]);
  const touchX = useRef(null);

  // Lock the page once for the whole time the lightbox is open
  useEffect(() => lockScroll(), []);
  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopImmediatePropagation();
        onClose();
      }
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [go, onClose]);

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current == null || total < 2) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
    >
      <button ref={closeRef} type="button" className="lightbox__close" onClick={onClose} aria-label={t('gallery.close')}>
        <Icon name="close" size={24} />
      </button>
      {total > 1 && (
        <button
          type="button"
          className="lightbox__nav lightbox__nav--prev"
          onClick={(e) => { e.stopPropagation(); go(-1); }}
          aria-label={t('gallery.prev')}
        >
          <Icon name="arrowLeft" size={24} />
        </button>
      )}
      <figure className="lightbox__figure" onClick={(e) => e.stopPropagation()}>
        {/* only the photo's base scale applies here, to trim a dark border */}
        <div className="lightbox__frame" style={photos[index].scale ? { '--scale': photos[index].scale } : undefined}>
          <img src={photos[index].src} alt={`${t('gallery.photo')} ${index + 1}`} />
        </div>
        <figcaption className="lightbox__count">{index + 1} / {total}</figcaption>
      </figure>
      {total > 1 && (
        <button
          type="button"
          className="lightbox__nav lightbox__nav--next"
          onClick={(e) => { e.stopPropagation(); go(1); }}
          aria-label={t('gallery.next')}
        >
          <Icon name="arrow" size={24} />
        </button>
      )}
    </div>
  );
}
