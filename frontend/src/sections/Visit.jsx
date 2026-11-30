import Button from '../components/Button';
import Icon from '../components/Icon';
import Photo from '../components/Photo';
import StatusPill from '../components/StatusPill';
import { useLang } from '../hooks/useLang';
import { useOpenNow } from '../hooks/useOpenNow';
import { HOURS } from '../data/hours';
import { pick } from '../data/photos';
import {
  ADDRESS, BOOKING_URL, DIRECTIONS_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL, MAP_EMBED_URL,
} from '../data/business';

const ORDER = [1, 2, 3, 4, 5, 6, 0];

export default function Visit() {
  const { t } = useLang();
  const { today } = useOpenNow();
  const days = t('visit.days');

  return (
    <section className="section visit" id="visit" aria-labelledby="visit-title">
      <div className="container visit__grid">
        <div className="visit__text">
          <p className="eyebrow" data-reveal>{t('visit.eyebrow')}</p>
          <h2 id="visit-title" className="section-title" data-reveal>{t('visit.title')}</h2>
          <p className="lead" data-reveal>{t('visit.text')}</p>
          <ul className="visit__contacts" data-reveal>
            <li>
              <Icon name="pin" />
              <span>{ADDRESS.full}</span>
            </li>
            <li>
              <Icon name="instagram" />
              <a className="link" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">{INSTAGRAM_HANDLE}</a>
            </li>
          </ul>
          <div className="visit__ctas" data-reveal>
            <Button href={DIRECTIONS_URL} external variant="primary" icon="arrow">
              {t('visit.directions')}
            </Button>
          </div>
        </div>

        <div className="hours-card" data-reveal>
          <div className="hours-card__head">
            <h3 className="hours-card__title">{t('visit.hoursTitle')}</h3>
            <span className="hours-card__badge">{t('visit.openDays')}</span>
          </div>
          <StatusPill className="hours-card__status" />
          <table className="hours-card__table">
            <tbody>
              {ORDER.map((d) => {
                const h = HOURS.find((x) => x.day === d);
                return (
                  <tr key={d} className={d === today ? 'is-today' : ''}>
                    <th scope="row">{days[d]}</th>
                    <td>{h.open} – {h.close}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <a className="btn btn--light btn--block" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
            <span className="btn__label">{t('visit.book')}</span>
            <Icon name="arrow" size={18} className="btn__icon" />
          </a>
        </div>
      </div>

      <div className="container visit__media">
        <Photo
          src={pick('exterior', 0)}
          alt="The front of Brazuka's Barbershop on Emmett Place, Cork"
          className="visit__photo"
        />
        <div className="visit__map" data-reveal>
          <iframe
            title={t('visit.mapTitle')}
            src={MAP_EMBED_URL}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
