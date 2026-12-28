export interface DateStripDay {
  /** YYYY-MM-DD in Asia/Kolkata */
  iso: string;
  /** Short weekday, e.g. "Mon", "Tue" */
  dayName: string;
  /** Day of month, e.g. "28" */
  dayNumber: string;
  /** Short month, e.g. "Dec" */
  monthShort: string;
  /** Accessible full label, e.g. "Mon 28 Dec" */
  label: string;
  /** 0 = Sun, 1 = Mon, ..., 6 = Sat */
  weekday: number;
  /** True when the day is Monday */
  isMonday: boolean;
  /** False by default for daily 11:00 AM – 10:30 PM listing (unconfirmed) */
  closed: boolean;
  /** True for the first day in the strip */
  isToday: boolean;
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

function getIstCalendarAnchor(date: Date): {
  year: number;
  month: number;
  day: number;
} {
  const formatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  const parts = formatter.formatToParts(date);
  const lookup = (type: Intl.DateTimeFormatPartTypes): number =>
    Number.parseInt(parts.find((p) => p.type === type)?.value ?? '0', 10);

  return {
    year: lookup('year'),
    month: lookup('month'),
    day: lookup('day'),
  };
}

/**
 * Generates a 30-day rolling date strip anchored to the current Asia/Kolkata (IST) date.
 */
export function generateDateStrip(
  days: number = 30,
  startDate: Date = new Date()
): DateStripDay[] {
  const anchor = getIstCalendarAnchor(startDate);
  const strip: DateStripDay[] = [];

  const displayFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'UTC',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });

  for (let i = 0; i < days; i += 1) {
    const utcDate = new Date(Date.UTC(anchor.year, anchor.month - 1, anchor.day + i));
    const parts = displayFormatter.formatToParts(utcDate);
    const lookup = (type: Intl.DateTimeFormatPartTypes): string =>
      parts.find((p) => p.type === type)?.value ?? '';

    const dayName = lookup('weekday');
    const dayNumber = lookup('day');
    const monthShort = lookup('month');
    const weekday = WEEKDAY_MAP[dayName] ?? utcDate.getUTCDay();
    const isMonday = weekday === 1;

    const yyyy = utcDate.getUTCFullYear();
    const mm = String(utcDate.getUTCMonth() + 1).padStart(2, '0');
    const dd = String(utcDate.getUTCDate()).padStart(2, '0');

    strip.push({
      iso: `${yyyy}-${mm}-${dd}`,
      dayName,
      dayNumber,
      monthShort,
      label: `${dayName} ${dayNumber} ${monthShort}`,
      weekday,
      isMonday,
      closed: false,
      isToday: i === 0,
    });
  }

  return strip;
}

const DAILY_IST_SLOTS = [
  '11:30',
  '12:00',
  '12:30',
  '13:00',
  '13:30',
  '14:00',
  '14:30',
  '19:00',
  '19:30',
  '20:00',
  '20:30',
  '21:00',
  '21:30',
  '22:00',
];

/**
 * Returns bookable demo time slots for Varnam Kitchen (daily 11:00 AM – 10:30 PM IST, unconfirmed).
 */
export function getTimeSlotsForWeekday(_weekday: number): string[] {
  return DAILY_IST_SLOTS;
}
