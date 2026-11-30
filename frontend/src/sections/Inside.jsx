import { useEffect, useRef, useState } from 'react';
import { useLang } from '../hooks/useLang';

const ROTATE_MS = 4000;
const DEFAULT_ACTIVE = 1;

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export default function Inside() {
  const { t } = useLang();
  const items = t('inside.items');
  const count = items.length;

  const sectionRef = useRef(null);
  const [active, setActive] = useState(DEFAULT_ACTIVE);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(
    typeof document === 'undefined' ? true : document.visibilityState === 'visible'
  );
  const [reduced, setReduced] = useState(prefersReducedMotion);

  // Section visibility
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setInView(true);
      return undefined;
    }
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Tab visibility
  useEffect(() => {
    const onVis = () => setPageVisible(document.visibilityState === 'visible');
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  // Reduced motion preference
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (!mq) return undefined;
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  // Chained timeout: each change schedules the next one
  const running = !paused && inView && pageVisible && !reduced && count > 1;
  useEffect(() => {
    if (!running) return undefined;
    const id = window.setTimeout(() => setActive((a) => (a + 1) % count), ROTATE_MS);
    return () => window.clearTimeout(id);
  }, [running, active, count]);

  const onBlur = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
  };

  return (
    <section
      ref={sectionRef}
      className="section inside"
      aria-labelledby="inside-title"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        if (reduced) setActive(DEFAULT_ACTIVE);
      }}
      onFocus={() => setPaused(true)}
      onBlur={onBlur}
    >
      <div className="container">
        <header className="inside__header">
          <p className="eyebrow" data-reveal>{t('inside.eyebrow')}</p>
          <h2 id="inside-title" className="section-title" data-reveal>{t('inside.title')}</h2>
        </header>
        <ol className="inside__grid">
          {items.map((item, i) => (
            <li
              key={item.n}
              className={`inside-card ${i === active ? 'is-active' : ''}`}
              style={{ '--i': i }}
              data-reveal
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <span className="inside-card__n">{item.n}</span>
              <h3 className="inside-card__title">{item.title}</h3>
              <p className="inside-card__text">{item.text}</p>
              <span className="inside-card__tag">{item.tag}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
