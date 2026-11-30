import { useEffect, useMemo, useRef, useState } from 'react';
import Photo from '../components/Photo';
import Icon from '../components/Icon';
import Lightbox from '../components/Lightbox';
import GalleryOverlay from '../components/GalleryOverlay';
import { useLang } from '../hooks/useLang';
import { PHOTOS } from '../data/photos';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/business';

const PLACEHOLDER_COUNT = 5;
const ROTATE_MS = 4000; // time each photo stays featured
const UP_NEXT = 6; // thumbnails: the next photos in the queue

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// Fisher-Yates: a fresh random order on every visit
function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Per-photo framing (GALLERY_TWEAKS in photos.js) as CSS variables
const tweakVars = (p) => {
  const v = { ...(p.scale && { '--scale': p.scale }), ...(p.focus && { '--focus': p.focus }) };
  return Object.keys(v).length ? v : undefined;
};

// Showcase: one featured photo + the next photos as thumbnails. The featured photo
// rotates with a chained setTimeout. Pausing keeps the remaining time, so the timer
// and the progress bar (a CSS animation paused at the same moment) stay in sync.
export default function Gallery() {
  const { t } = useLang();
  // Booksy portfolio photos; falls back to /imgs/gallery if the portfolio folder is empty
  const photos = useMemo(() => shuffle(PHOTOS.portfolio.length ? PHOTOS.portfolio : PHOTOS.gallery), []);
  const total = photos.length;

  const showcaseRef = useRef(null);
  const allButtonRef = useRef(null);
  const [active, setActive] = useState(0);
  const [cycle, setCycle] = useState(0); // bumps to restart the timer on a manual pick
  const [open, setOpen] = useState(null);
  const [allOpen, setAllOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [reduced, setReduced] = useState(prefersReducedMotion);

  useEffect(() => {
    const el = showcaseRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setInView(true);
      return undefined;
    }
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [total]);

  useEffect(() => {
    const onVis = () => setPageVisible(document.visibilityState === 'visible');
    onVis();
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return undefined;
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const autoplay = total > 1 && !reduced;
  const running = autoplay && inView && pageVisible && !hovered && !focused && open === null && !allOpen;

  // Chained setTimeout with pause/resume. A new photo (or a manual pick) resets the clock.
  const remaining = useRef(ROTATE_MS);
  const slideKey = `${active}-${cycle}`;
  const lastSlide = useRef(slideKey);
  useEffect(() => {
    if (lastSlide.current !== slideKey) {
      lastSlide.current = slideKey;
      remaining.current = ROTATE_MS;
    }
    if (!running) return undefined;
    const startedAt = Date.now();
    const id = window.setTimeout(() => {
      remaining.current = ROTATE_MS;
      setActive((a) => (a + 1) % total);
    }, remaining.current);
    return () => {
      window.clearTimeout(id);
      remaining.current = Math.max(0, remaining.current - (Date.now() - startedAt));
    };
  }, [running, slideKey, total]);

  const show = (i) => {
    setActive(i);
    setCycle((c) => c + 1);
  };

  const closeAll = () => {
    setAllOpen(false);
    requestAnimationFrame(() => allButtonRef.current?.focus({ preventScroll: true }));
  };

  const onBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
  };

  const upNext = Array.from({ length: Math.min(UP_NEXT, total - 1) }, (_, k) => (active + k + 1) % total);

  return (
    <section className="section gallery" id="gallery" aria-labelledby="gallery-title">
      <div className="container">
        <header className="gallery__header">
          <div>
            <p className="eyebrow" data-reveal>{t('gallery.eyebrow')}</p>
            <h2 id="gallery-title" className="section-title" data-reveal>{t('gallery.title')}</h2>
          </div>
          <a className="gallery__follow link" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" data-reveal>
            <Icon name="instagram" size={20} />
            {t('gallery.follow', { handle: INSTAGRAM_HANDLE })}
          </a>
        </header>

        {total > 0 ? (
          <>
            <div
              ref={showcaseRef}
              className={`showcase ${running ? '' : 'is-paused'}`}
              data-reveal
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              onFocus={(e) => e.target.matches(':focus-visible') && setFocused(true)}
              onBlur={onBlur}
            >
              <button
                type="button"
                className="showcase__stage"
                onClick={() => setOpen(active)}
                aria-label={t('gallery.open', { n: active + 1 })}
              >
                {photos.map((p, i) => (
                  <img
                    key={p.name}
                    src={p.src}
                    alt={i === active ? `${t('gallery.photo')} ${i + 1}` : ''}
                    className={`showcase__img ${i === active ? 'is-active' : ''}`}
                    style={tweakVars(p)}
                    loading={i === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    aria-hidden={i === active ? undefined : true}
                  />
                ))}
                <span className="showcase__count" aria-hidden="true">
                  {String(active + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
                {autoplay && (
                  <span className="showcase__progress" aria-hidden="true">
                    <span
                      key={slideKey}
                      className="showcase__progress-fill"
                      style={{ '--rotate-ms': `${ROTATE_MS}ms` }}
                    />
                  </span>
                )}
              </button>

              <ul className="showcase__thumbs" aria-label={t('gallery.upNext')}>
                {upNext.map((i, k) => (
                  <li key={photos[i].name} className="showcase__thumb-item">
                    <button
                      type="button"
                      className={`showcase__thumb ${k === 0 ? 'is-next' : ''}`}
                      onClick={() => show(i)}
                      aria-label={t('gallery.show', { n: i + 1 })}
                    >
                      <img src={photos[i].src} alt="" loading="lazy" decoding="async" style={tweakVars(photos[i])} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="gallery__more" data-reveal>
              <button
                ref={allButtonRef}
                type="button"
                className="btn btn--dark gallery__open"
                onClick={() => setAllOpen(true)}
                aria-haspopup="dialog"
              >
                <span className="btn__label">{t('gallery.openAll', { n: total })}</span>
                <Icon name="arrow" size={18} className="btn__icon" />
              </button>
            </div>
          </>
        ) : (
          <ul className="gallery__grid">
            {Array.from({ length: PLACEHOLDER_COUNT }, (_, i) => (
              <li key={i} className="gallery__item">
                <Photo src={null} tone={i % 3 === 1 ? 'dark' : 'light'} />
              </li>
            ))}
          </ul>
        )}
      </div>

      {allOpen && <GalleryOverlay photos={photos} onClose={closeAll} onOpenPhoto={setOpen} lightboxOpen={open !== null} />}
      {open !== null && <Lightbox photos={photos} index={open} onClose={() => setOpen(null)} onChange={setOpen} />}
    </section>
  );
}
