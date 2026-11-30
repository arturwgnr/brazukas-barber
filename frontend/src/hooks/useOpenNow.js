import { useEffect, useState } from 'react';
import { HOURS, TIMEZONE } from '../data/hours';

const toMinutes = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

// Current day (0-6) and minutes since midnight in Cork, whatever the visitor's timezone.
function corkNow() {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: TIMEZONE,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date());
  const get = (type) => parts.find((p) => p.type === type)?.value;
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  return {
    day: days.indexOf(get('weekday')),
    minutes: Number(get('hour')) * 60 + Number(get('minute')),
  };
}

export function computeStatus() {
  const { day, minutes } = corkNow();
  const today = HOURS.find((h) => h.day === day);

  if (today && minutes >= toMinutes(today.open) && minutes < toMinutes(today.close)) {
    return { open: true, today: day, close: today.close };
  }

  // Closed: find the next opening (later today or the following days).
  if (today && minutes < toMinutes(today.open)) {
    return { open: false, today: day, nextDay: day, nextOffset: 0, opens: today.open };
  }
  for (let offset = 1; offset <= 7; offset += 1) {
    const d = (day + offset) % 7;
    const h = HOURS.find((x) => x.day === d);
    if (h) return { open: false, today: day, nextDay: d, nextOffset: offset, opens: h.open };
  }
  return { open: false, today: day };
}

export function useOpenNow() {
  const [status, setStatus] = useState(computeStatus);
  useEffect(() => {
    const id = window.setInterval(() => setStatus(computeStatus()), 60_000);
    return () => window.clearInterval(id);
  }, []);
  return status;
}
