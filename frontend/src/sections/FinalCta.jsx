import Button from '../components/Button';
import { useLang } from '../hooks/useLang';
import { BOOKING_URL } from '../data/business';

export default function FinalCta() {
  const { t } = useLang();
  return (
    <section className="final-cta" aria-labelledby="cta-title">
      <div className="final-cta__stripe" aria-hidden="true" />
      <div className="container final-cta__inner">
        <h2 id="cta-title" className="final-cta__title" data-reveal>{t('cta.title')}</h2>
        <p className="final-cta__sub" data-reveal>{t('cta.sub')}</p>
        <div data-reveal>
          <Button href={BOOKING_URL} external variant="primary" icon="arrow" className="btn--large">
            {t('cta.button')}
          </Button>
        </div>
      </div>
    </section>
  );
}
