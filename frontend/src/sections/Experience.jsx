import Icon from '../components/Icon';
import Photo from '../components/Photo';
import { WavePattern } from '../components/Wave';
import { useLang } from '../hooks/useLang';
import { featured } from '../data/photos';

const AMENITIES = [
  { id: 'card', icon: 'card' },
  { id: 'wheelchair', icon: 'wheelchair' },
  { id: 'pets', icon: 'paw' },
  { id: 'wifi', icon: 'wifi' },
  { id: 'loyalty', icon: 'loyalty' },
];

export default function Experience() {
  const { t } = useLang();

  return (
    <section className="section section--dark experience" id="experience" aria-labelledby="experience-title">
      <WavePattern className="experience__waves" />
      <div className="container experience__grid">
        <div className="experience__text">
          <p className="eyebrow eyebrow--light" data-reveal>{t('experience.eyebrow')}</p>
          <h2 id="experience-title" className="section-title" data-reveal>{t('experience.title')}</h2>
          <p className="lead" data-reveal>{t('experience.p1')}</p>
          <p data-reveal>{t('experience.p2')}</p>

          <dl className="experience__stats" data-reveal>
            <div>
              <dt>{t('experience.statTv')}</dt>
              <dd>{t('experience.statTvLabel')}</dd>
            </div>
            <div>
              <dt>{t('experience.statPool')}</dt>
              <dd>{t('experience.statPoolLabel')}</dd>
            </div>
          </dl>

          <h3 className="experience__amenities-title" data-reveal>{t('experience.amenitiesTitle')}</h3>
          <ul className="amenities" data-reveal>
            {AMENITIES.map((a) => (
              <li key={a.id} className="amenities__item">
                <Icon name={a.icon} size={20} />
                {t(`experience.amenities.${a.id}`)}
              </li>
            ))}
          </ul>
        </div>

        <div className="experience__media">
          {/* The quote is anchored to the main photo's bottom-right corner */}
          <div className="experience__main">
            <Photo
              {...featured('experienceMain')}
              alt="A barber finishing a haircut at Brazuka's"
              className="experience__photo experience__photo--main"
              tone="dark"
            />
            <blockquote className="experience__quote" data-reveal>
              <p>“{t('experience.quote')}”</p>
              <cite>Brazuka's</cite>
            </blockquote>
          </div>
          <Photo
            {...featured('experienceSmall')}
            alt="The PlayStation 5 gaming corner at Brazuka's"
            className="experience__photo experience__photo--small"
            tone="dark"
          />
        </div>
      </div>
    </section>
  );
}
