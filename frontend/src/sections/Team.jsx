import { useEffect, useRef, useState } from 'react';
import Photo from '../components/Photo';
import { useLang } from '../hooks/useLang';
import { TEAM } from '../data/team';
import { teamPhoto } from '../data/photos';
import { BOOKING_URL } from '../data/business';

const CAROUSEL_QUERY = '(max-width: 899px)';
const AUTOPLAY_MS = 3500;
const RESUME_AFTER_MS = 6000;

const matches = (q) => typeof window !== 'undefined' && !!window.matchMedia?.(q).matches;

// Below 900px the row becomes a contained carousel: swipeable, snapping, with a
// gentle autoplay that pauses after any manual interaction. Desktop keeps the 5-col grid.
export default function Team() {
  const { t } = useLang();
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const lastInteraction = useRef(0);
  const [current, setCurrent] = useState(0);
  const currentRef = useRef(0);
  currentRef.current = current;
  const [isCarousel, setIsCarousel] = useState(() => matches(CAROUSEL_QUERY));
  const [reduced, setReduced] = useState(() => matches('(prefers-reduced-motion: reduce)'));
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    const mqs = [
      [window.matchMedia(CAROUSEL_QUERY), setIsCarousel],
      [window.matchMedia('(prefers-reduced-motion: reduce)'), setReduced],
    ];
    const offs = mqs.map(([mq, set]) => {
      const fn = () => set(mq.matches);
      mq.addEventListener('change', fn);
      return () => mq.removeEventListener('change', fn);
    });
    return () => offs.forEach((off) => off());
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setInView(true);
      return undefined;
    }
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onVis = () => setPageVisible(document.visibilityState === 'visible');
    onVis();
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  const cards = () => (trackRef.current ? [...trackRef.current.children] : []);
  const offsetOf = (i) => {
    const list = cards();
    return list[i] ? list[i].offsetLeft - list[0].offsetLeft : 0;
  };

  const scrollToCard = (i) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: offsetOf(i), behavior: reduced ? 'auto' : 'smooth' });
  };

  // Keep the dots in sync with the visible card
  useEffect(() => {
    const track = trackRef.current;
    if (!track || !isCarousel) return undefined;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const list = cards();
        if (!list.length) return;
        const max = track.scrollWidth - track.clientWidth;
        if (track.scrollLeft >= max - 2) {
          setCurrent(list.length - 1);
          return;
        }
        let best = 0;
        list.forEach((_, i) => {
          if (Math.abs(offsetOf(i) - track.scrollLeft) < Math.abs(offsetOf(best) - track.scrollLeft)) best = i;
        });
        setCurrent(best);
      });
    };
    const markInteraction = () => {
      lastInteraction.current = Date.now();
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach((ev) =>
      track.addEventListener(ev, markInteraction, { passive: true })
    );
    return () => {
      cancelAnimationFrame(raf);
      track.removeEventListener('scroll', onScroll);
      ['pointerdown', 'touchstart', 'wheel', 'keydown'].forEach((ev) => track.removeEventListener(ev, markInteraction));
    };
  }, [isCarousel]);

  // Autoplay: advance one card; after the last, glide back to the first
  const running = isCarousel && inView && pageVisible && !reduced;
  useEffect(() => {
    if (!running) return undefined;
    const id = window.setInterval(() => {
      if (Date.now() - lastInteraction.current < RESUME_AFTER_MS) return;
      scrollToCard((currentRef.current + 1) % TEAM.length); // the scroll listener updates `current`
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [running]); // eslint-disable-line react-hooks/exhaustive-deps

  const metaFor = (m) => {
    if (m.since) return t('team.since', { year: m.since });
    if (m.years) return t('team.years', { years: m.years });
    return t('team.barber');
  };

  return (
    <section ref={sectionRef} className="section team" id="team" aria-labelledby="team-title">
      <div className="container">
        <header className="team__header">
          <p className="eyebrow" data-reveal>{t('team.eyebrow')}</p>
          <h2 id="team-title" className="section-title team__title" data-reveal>{t('team.title')}</h2>
          <p className="team__intro" data-reveal>{t('team.intro')}</p>
        </header>
      </div>

      <ul ref={trackRef} className="team__row">
        {TEAM.map((m, i) => (
          <li key={m.slug} className="barber" style={{ '--i': i }} data-reveal>
            <Photo
              src={teamPhoto(m.slug)}
              alt={`${m.name}, barber at Brazuka's`}
              className="barber__photo"
              tone="dark"
              label={m.name}
              {...m.photo}
            />
            <div className="barber__body">
              <div className="barber__head">
                <h3 className="barber__name">{m.name}</h3>
                <span className="barber__meta">{metaFor(m)}</span>
              </div>
              <p className="barber__role">{t(`team.members.${m.slug}.role`)}</p>
              <p className="barber__spec">{t(`team.members.${m.slug}.spec`)}</p>
              <a className="barber__book link" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                {t('team.bookWith', { name: m.name.split(' ')[0] })}
              </a>
            </div>
          </li>
        ))}
      </ul>

      {isCarousel && (
        <div className="team__dots" role="group" aria-label={t('team.title')}>
          {TEAM.map((m, i) => (
            <button
              key={m.slug}
              type="button"
              className={`team__dot ${i === current ? 'is-active' : ''}`}
              aria-label={m.name}
              aria-current={i === current ? 'true' : undefined}
              onClick={() => {
                lastInteraction.current = Date.now();
                scrollToCard(i);
              }}
            />
          ))}
        </div>
      )}
    </section>
  );
}
