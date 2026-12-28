import { useEffect, useState } from 'react';

export interface LondonTimeStatus {
  /** Formatted HH:MM in Asia/Kolkata (IST) */
  timeShort: string;
  /** Formatted HH:MM:SS in Asia/Kolkata (IST) */
  timeFull: string;
  /** Weekday index: 0 = Sun, 1 = Mon, ..., 6 = Sat */
  weekday: number;
  /** Short weekday name in Asia/Kolkata */
  weekdayShort: string;
  /** Whether the restaurant is currently within the listed service window */
  isOpen: boolean;
  /** Concise status badge text */
  statusLabel: 'Open now' | 'Closed';
  /** Helpful service window detail */
  statusDetail: string;
  /** Timeline progress percentage from 11:00 AM (0%) to 10:30 PM (100%) */
  progressPercent: number;
}

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

const START_MINUTE = 11 * 60; // 11:00 AM IST
const END_MINUTE = 22 * 60 + 30; // 10:30 PM IST
const SPAN_MINUTES = END_MINUTE - START_MINUTE; // 690 minutes

function getIndiaParts(date: Date): {
  weekday: number;
  weekdayShort: string;
  hour: number;
  minute: number;
  second: number;
} {
  const formatter = new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const lookup = (type: Intl.DateTimeFormatPartTypes): string =>
    parts.find((p) => p.type === type)?.value ?? '';

  const weekdayShort = lookup('weekday');
  const rawHour = Number.parseInt(lookup('hour'), 10);
  const hour = rawHour === 24 ? 0 : rawHour;
  const minute = Number.parseInt(lookup('minute'), 10);
  const second = Number.parseInt(lookup('second'), 10);

  return {
    weekday: WEEKDAY_MAP[weekdayShort] ?? 0,
    weekdayShort,
    hour: Number.isNaN(hour) ? 0 : hour,
    minute: Number.isNaN(minute) ? 0 : minute,
    second: Number.isNaN(second) ? 0 : second,
  };
}

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

/**
 * Computes live Asia/Kolkata (IST) time, Varnam Kitchen service status
 * (11:00 AM – 10:30 PM daily, unconfirmed), and timeline progress.
 *
 * Exported as `getLondonServiceStatus` for backwards compatibility with existing imports.
 */
export function getLondonServiceStatus(date: Date = new Date()): LondonTimeStatus {
  const { weekday, weekdayShort, hour, minute, second } = getIndiaParts(date);
  const totalMinutes = hour * 60 + minute;

  const timeShort = `${pad2(hour)}:${pad2(minute)}`;
  const timeFull = `${timeShort}:${pad2(second)}`;

  const isOpen = totalMinutes >= START_MINUTE && totalMinutes < END_MINUTE;
  let statusDetail: string;

  if (isOpen) {
    statusDetail = 'IST · Listed 11:00 AM – 10:30 PM (unconfirmed)';
  } else if (totalMinutes < START_MINUTE) {
    statusDetail = 'Closed · Listed open 11:00 AM IST (unconfirmed)';
  } else {
    statusDetail = 'Closed · Opens tomorrow 11:00 AM IST (unconfirmed)';
  }

  const rawProgress = ((totalMinutes - START_MINUTE) / SPAN_MINUTES) * 100;
  const progressPercent = Math.max(0, Math.min(100, Math.round(rawProgress * 10) / 10));

  return {
    timeShort,
    timeFull,
    weekday,
    weekdayShort,
    isOpen,
    statusLabel: isOpen ? 'Open now' : 'Closed',
    statusDetail,
    progressPercent,
  };
}

/**
 * React hook returning live Asia/Kolkata (IST) clock & Varnam Kitchen service status,
 * updated every second. Exported as `useLondonTime` to preserve existing component imports.
 */
export function useLondonTime(): LondonTimeStatus {
  const [status, setStatus] = useState<LondonTimeStatus>(() =>
    getLondonServiceStatus(new Date())
  );

  useEffect(() => {
    const interval = window.setInterval(() => {
      setStatus(getLondonServiceStatus(new Date()));
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  return status;
}
