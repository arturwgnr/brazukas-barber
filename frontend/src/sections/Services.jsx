import { useState } from 'react';
import Icon from '../components/Icon';
import { useLang } from '../hooks/useLang';
import { SERVICES, COMBOS } from '../data/services';
import { BOOKING_URL } from '../data/business';

const TABS = ['all', 'hair', 'beard', 'combos'];

function ComboCard({ combo, t, large }) {
  return (
    <article className={`combo ${large ? 'combo--large' : ''}`} data-reveal>
      <div className="combo__stripe" aria-hidden="true" />
      <div className="combo__head">
        <span className={`combo__badge combo__badge--${combo.badge}`}>{t(`services.badges.${combo.badge}`)}</span>
        <span className="combo__price">€{combo.price}</span>
      </div>
      <h4 className="combo__name">{t(`services.items.${combo.id}.name`)}</h4>
      <p className="combo__meta">{combo.minutes} {t('services.min')}</p>
      <p className="combo__desc">{t(`services.items.${combo.id}.desc`)}</p>
      <a className="btn btn--dark btn--block" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
        <span className="btn__label">{t('services.bookCombo')}</span>
        <Icon name="arrow" size={18} className="btn__icon" />
      </a>
    </article>
  );
}

export default function Services() {
  const { t } = useLang();
  const [tab, setTab] = useState('all');
  const list = tab === 'all' ? SERVICES : SERVICES.filter((s) => s.category === tab);

  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="container">
        <header className="services__header">
          <div>
            <p className="eyebrow" data-reveal>{t('services.eyebrow')}</p>
            <h2 id="services-title" className="section-title" data-reveal>{t('services.title')}</h2>
          </div>
          <p className="services__intro lead" data-reveal>{t('services.intro')}</p>
        </header>

        <div className="tabs" role="tablist" aria-label={t('services.title')} data-reveal>
          {TABS.map((id) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              className={`tabs__tab ${tab === id ? 'is-active' : ''}`}
              onClick={() => setTab(id)}
            >
              {t(`services.tabs.${id}`)}
            </button>
          ))}
        </div>

        {tab === 'combos' ? (
          <div className="services__combos-full" role="tabpanel">
            {COMBOS.map((c) => (
              <ComboCard key={c.id} combo={c} t={t} large />
            ))}
          </div>
        ) : (
          <div className="services__grid" role="tabpanel">
            <ul className="menu">
              {list.map((s) => (
                <li key={s.id} className="menu__row" data-reveal>
                  <div className="menu__main">
                    <h3 className="menu__name">{t(`services.items.${s.id}.name`)}</h3>
                    <span className="menu__dots" aria-hidden="true" />
                    <span className="menu__price">€{s.price}</span>
                  </div>
                  <div className="menu__sub">
                    <p className="menu__desc">
                      {t(`services.items.${s.id}.desc`)}
                      <span className="menu__time"> · {s.minutes} {t('services.min')}</span>
                    </p>
                    <a className="menu__book" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                      {t('services.book')}
                      <Icon name="arrow" size={14} className="menu__book-icon" />
                    </a>
                  </div>
                </li>
              ))}
            </ul>

            <aside className="services__aside">
              <p className="eyebrow" data-reveal>{t('services.combosTitle')}</p>
              {COMBOS.map((c) => (
                <ComboCard key={c.id} combo={c} t={t} />
              ))}
            </aside>
          </div>
        )}
      </div>
    </section>
  );
}
