import { useLayoutEffect, useRef, useState } from 'react';
import { useLang } from '../hooks/useLang';

const SPEED_PX_PER_S = 40;

// Infinite marquee: two identical halves, animated from 0 to -50%.
// Each half repeats the item list enough times to be wider than the viewport,
// so the seam never shows on wide screens. Duration scales with the half's
// width to keep the speed constant.
export default function Marquee() {
  const { t, lang } = useLang();
  const items = t('marquee');
  const rowRef = useRef(null);
  const [reps, setReps] = useState(3);
  const [duration, setDuration] = useState(60);

  useLayoutEffect(() => {
    const measure = () => {
      const row = rowRef.current;
      if (!row) return;
      const rowWidth = row.scrollWidth;
      if (!rowWidth) return;
      const listWidth = rowWidth / reps;
      const needed = Math.max(2, Math.ceil(window.innerWidth / listWidth) + 1);
      if (needed !== reps) {
        setReps(needed);
        return; // re-measures after re-render
      }
      setDuration(rowWidth / SPEED_PX_PER_S);
    };

    measure();
    let raf = 0;
    const onResize = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    };
    window.addEventListener('resize', onResize);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
    };
  }, [reps, lang]);

  const list = Array.from({ length: reps }, (_, r) => items.map((item) => ({ item, key: `${r}-${item}` }))).flat();

  const row = (hidden, ref) => (
    <ul className="marquee__row" aria-hidden={hidden || undefined} ref={ref}>
      {list.map(({ item, key }) => (
        <li key={key} className="marquee__item">
          {item}
          <span className="marquee__sep" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee" role="presentation">
      <div className="marquee__stripe" aria-hidden="true" />
      <div className="marquee__viewport">
        <div key={lang} className="marquee__track" style={{ '--marquee-dur': `${duration}s` }}>
          {row(false, rowRef)}
          {row(true)}
        </div>
      </div>
      <div className="marquee__stripe" aria-hidden="true" />
    </div>
  );
}
