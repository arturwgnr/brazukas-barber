import Logo from './Logo';
import { useLang } from '../hooks/useLang';

// A real photo with the clip-path reveal, or an elegant placeholder until the photo exists.
export default function Photo({ src, alt = '', label, className = '', ratio, focus, scale, tone = 'light', eager = false }) {
  const { t } = useLang();
  const vars = {
    ...(ratio && { aspectRatio: ratio }),
    ...(focus && { '--focus': focus }),
    ...(scale && { '--scale': scale }),
  };
  const style = Object.keys(vars).length ? vars : undefined;

  if (!src) {
    return (
      <div className={`photo photo--placeholder photo--${tone} ${className}`} style={style} data-reveal="mask">
        <div className="photo__placeholder">
          <Logo variant="plain" height={44} className="photo__badge" />
          <span className="photo__hint">{label || t('placeholder.photo')}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`photo photo--img photo--${tone} ${className}`} style={style} data-reveal="mask">
      <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
    </div>
  );
}
