import Logo from '../components/Logo';
import Icon from '../components/Icon';
import { useLang } from '../hooks/useLang';
import { ADDRESS, BOOKING_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/business';

const LINKS = ['services', 'experience', 'team', 'gallery', 'reviews', 'visit'];

export default function Footer() {
  const { t } = useLang();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo height={96} />
          <p className="footer__tagline">{t('footer.tagline')}</p>
        </div>
        <nav className="footer__col" aria-label={t('footer.explore')}>
          <h3 className="footer__heading">{t('footer.explore')}</h3>
          {LINKS.map((id) => (
            <a key={id} href={`#${id}`} className="footer__link">{t(`nav.${id}`)}</a>
          ))}
        </nav>
        <div className="footer__col">
          <h3 className="footer__heading">{t('footer.hours')}</h3>
          <p>{t('visit.monFri')}<br /><span className="footer__muted">09:00 – 19:00</span></p>
          <p>{t('visit.days')[6]}<br /><span className="footer__muted">09:00 – 17:00</span></p>
          <p>{t('visit.days')[0]}<br /><span className="footer__muted">10:00 – 16:00</span></p>
        </div>
        <div className="footer__col">
          <h3 className="footer__heading">{t('footer.contact')}</h3>
          <p>{ADDRESS.line1}<br />{ADDRESS.line2}<br />{ADDRESS.eircode}</p>
          <a href={INSTAGRAM_URL} className="footer__link footer__ig" target="_blank" rel="noopener noreferrer">
            <Icon name="instagram" size={18} /> {INSTAGRAM_HANDLE}
          </a>
          <a href={BOOKING_URL} className="footer__link" target="_blank" rel="noopener noreferrer">Booksy</a>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>{t('footer.rights')}</span>
        <span>
          {t('footer.credit')} <a href="#top" className="footer__credit">TrendCode</a>
        </span>
      </div>
    </footer>
  );
}
