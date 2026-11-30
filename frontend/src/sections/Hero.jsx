import Button from '../components/Button';
import Logo from '../components/Logo';
import Photo from '../components/Photo';
import StatusPill from '../components/StatusPill';
import Icon from '../components/Icon';
import { WaveEdge } from '../components/Wave';
import { useLang } from '../hooks/useLang';
import { ADDRESS, BOOKING_URL, RATINGS } from '../data/business';
import { featured } from '../data/photos';

export default function Hero() {
  const { t } = useLang();
  const heroPhoto = featured('heroCard');

  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="eyebrow eyebrow--pill hero__eyebrow load-in" style={{ '--d': 0 }}>
            <span className="eyebrow__dot" aria-hidden="true" />
            {t('hero.eyebrow')}
          </p>
          <h1 className="hero__title">
            <span className="load-in" style={{ '--d': 1 }}>{t('hero.titleA')}</span>
            <span className="load-in" style={{ '--d': 2 }}>
              {t('hero.titleB')} <em className="hero__accent">{t('hero.titleAccent')}</em>
            </span>
          </h1>
          <p className="hero__sub load-in" style={{ '--d': 3 }}>{t('hero.sub')}</p>
          <div className="hero__ctas load-in" style={{ '--d': 4 }}>
            <Button href={BOOKING_URL} external variant="light" icon="arrow">
              {t('hero.ctaPrimary')}
            </Button>
            <Button href="#services" variant="ghost">
              {t('hero.ctaSecondary')}
            </Button>
          </div>
          <ul className="hero__badges load-in" style={{ '--d': 5 }}>
            <li>
              <strong>★ {RATINGS.booksy.score}</strong>
              <span>{t('hero.badgeBooksy')}</span>
            </li>
            <li>
              <strong>★ {RATINGS.google.score}</strong>
              <span>{t('hero.badgeGoogle')}</span>
            </li>
            <li>
              <strong>{RATINGS.rank}</strong>
              <span>{t('hero.badgeRank')}</span>
            </li>
          </ul>
        </div>

        <aside className="hero-card load-in" style={{ '--d': 3 }} aria-label={t('hero.cardTitle')}>
          <div className="hero-card__top">
            <span className="hero-card__label">{t('hero.cardLabel')}</span>
            <span className="hero-card__live">
              <span className="hero-card__live-dot" aria-hidden="true" />
              {t('hero.live')}
            </span>
          </div>
          <Photo
            {...heroPhoto}
            alt="The shopfront of Brazuka's Barbershop on Emmett Place, Cork"
            className="hero-card__photo"
            tone="dark"
            eager
          />
          <div className="hero-card__body">
            <Logo height={64} className="hero-card__logo" />
            <div>
              <p className="hero-card__title">{t('hero.cardTitle')}</p>
              <p className="hero-card__address">{ADDRESS.full}</p>
            </div>
          </div>
          <div className="hero-card__footer">
            <StatusPill />
            <span className="hero-card__note">
              <Icon name="scissors" size={16} />
              {t('hero.cardNote')}
            </span>
          </div>
        </aside>
      </div>
      <WaveEdge className="hero__wave" />
    </section>
  );
}
