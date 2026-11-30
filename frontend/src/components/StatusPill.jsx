import { useLang } from '../hooks/useLang';
import { useOpenNow } from '../hooks/useOpenNow';

export default function StatusPill({ className = '' }) {
  const { t } = useLang();
  const status = useOpenNow();

  let text;
  if (status.open) {
    text = t('status.openUntil', { time: status.close });
  } else if (status.opens) {
    const dayName =
      status.nextOffset === 0
        ? t('status.today')
        : status.nextOffset === 1
          ? t('status.tomorrow')
          : t('visit.days')[status.nextDay];
    text = t('status.closedOpens', { day: dayName, time: status.opens });
  }

  return (
    <span className={`status ${status.open ? 'status--open' : 'status--closed'} ${className}`}>
      <span className="status__dot" aria-hidden="true" />
      <span>{text}</span>
    </span>
  );
}
