import Icon from '../components/Icon';
import StatusPill from '../components/StatusPill';
import { useLang } from '../hooks/useLang';
import { ADDRESS, DIRECTIONS_URL, RATINGS } from '../data/business';

export default function InfoStrip() {
  const { t } = useLang();
  return (
    <div className="info-strip">
      <div className="container info-strip__inner">
        <div className="info-strip__item">
          <Icon name="clock" size={18} />
          <StatusPill className="status--plain" />
        </div>
        <div className="info-strip__item">
          <Icon name="pin" size={18} />
          <span>{ADDRESS.line1}, Cork</span>
          <a className="link" href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">
            {t('info.directions')}
          </a>
        </div>
        <div className="info-strip__item">
          <span className="info-strip__stars" aria-hidden="true">★★★★★</span>
          <span>
            <strong>{RATINGS.booksy.score}</strong> {t('info.reviews')}
          </span>
        </div>
      </div>
    </div>
  );
}
