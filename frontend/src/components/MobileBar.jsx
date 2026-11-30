import Icon from './Icon';
import { useLang } from '../hooks/useLang';
import { BOOKING_URL, DIRECTIONS_URL } from '../data/business';

export default function MobileBar() {
  const { t } = useLang();
  return (
    <div className="mobile-bar">
      <a className="mobile-bar__btn mobile-bar__btn--ghost" href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">
        <Icon name="pin" size={18} />
        {t('nav.directions')}
      </a>
      <a className="mobile-bar__btn mobile-bar__btn--primary" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
        <Icon name="calendar" size={18} />
        {t('nav.book')}
      </a>
    </div>
  );
}
