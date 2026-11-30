import logoEn from '../assets/logo/logo-en.webp';
import logoPt from '../assets/logo/logo-pt.webp';
import { useLang } from '../hooks/useLang';

// The shield is white on transparent. On light backgrounds use variant="badge",
// which sets it on a small dark tile so it stays visible.
export default function Logo({ variant = 'plain', className = '', height = 56 }) {
  const { lang } = useLang();
  const src = lang === 'pt' ? logoPt : logoEn;
  return (
    <span className={`logo logo--${variant} ${className}`} style={{ height }}>
      <img
        key={lang}
        className="logo__img"
        src={src}
        alt="Brazuka's Barbershop"
        height={height}
        width={Math.round(height * 0.77)}
        decoding="async"
      />
    </span>
  );
}
