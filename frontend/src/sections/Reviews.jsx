import { useState } from 'react';
import Icon from '../components/Icon';
import { useLang } from '../hooks/useLang';
import { REVIEWS } from '../data/reviews';
import { BOOKING_URL, RATINGS } from '../data/business';

export default function Reviews() {
  const { t } = useLang();
  const [index, setIndex] = useState(0);
  const total = REVIEWS.length;
  const go = (step) => setIndex((i) => (i + step + total) % total);
  const review = REVIEWS[index];

  return (
    <section className="section reviews" id="reviews" aria-labelledby="reviews-title">
      <div className="container reviews__grid">
        <div className="reviews__score">
          <p className="eyebrow" data-reveal>{t('reviews.eyebrow')}</p>
          <p className="reviews__big" data-reveal aria-hidden="true">{RATINGS.booksy.score}</p>
          <p className="reviews__stars" data-reveal aria-hidden="true">★★★★★</p>
          <h2 id="reviews-title" className="reviews__title" data-reveal>{t('reviews.title')}</h2>
          <p className="reviews__sub" data-reveal>{t('reviews.sub')}</p>
          <a className="link reviews__more" href={BOOKING_URL} target="_blank" rel="noopener noreferrer" data-reveal>
            {t('reviews.readMore')}
          </a>
        </div>

        <div className="reviews__slider" data-reveal>
          <figure key={index} className={`review ${review.placeholder ? 'review--placeholder' : ''}`} aria-live="polite">
            <span className="review__mark" aria-hidden="true">“</span>
            <blockquote className="review__quote">{review.quote}</blockquote>
            <figcaption className="review__author">
              <span className="review__stars" aria-hidden="true">★★★★★</span>
              {review.author} · {review.source}
            </figcaption>
          </figure>

          <div className="reviews__controls">
            <div className="reviews__dots" aria-hidden="true">
              {REVIEWS.map((_, i) => (
                <span key={i} className={`reviews__dot ${i === index ? 'is-active' : ''}`} />
              ))}
            </div>
            <div className="reviews__arrows">
              <button type="button" className="round-btn" onClick={() => go(-1)} aria-label={t('reviews.prev')}>
                <Icon name="arrowLeft" size={20} />
              </button>
              <button type="button" className="round-btn" onClick={() => go(1)} aria-label={t('reviews.next')}>
                <Icon name="arrow" size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
