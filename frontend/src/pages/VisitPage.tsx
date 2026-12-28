import { useMemo, useState, type FormEvent } from 'react';
import { ArrowRight, Check, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { PlaceholderPhoto } from '../components/PlaceholderPhoto';
import { Reveal } from '../components/Reveal';
import { OPENING_HOURS, PHOTO_BY_ID, RESTAURANT_INFO } from '../data/periyar';
import { useLondonTime } from '../hooks/useLondonTime';
import { generateDateStrip, getTimeSlotsForWeekday } from '../utils/dates';
import { validateVisitForm } from '../utils/validation';

type FieldName = 'date' | 'time' | 'guests' | 'name';

const GUEST_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8] as const;

const IST_DEFAULT_SLOTS = [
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

function getIstTimeSlots(weekday: number): string[] {
  const slots = getTimeSlotsForWeekday(weekday);
  return slots.length > 0 ? slots : IST_DEFAULT_SLOTS;
}

function formatSlotLabel(slot: string): string {
  const [hourStr, minStr] = slot.split(':');
  const hour24 = Number.parseInt(hourStr ?? '0', 10);
  if (Number.isNaN(hour24) || !minStr) return slot;
  const hour12 = hour24 > 12 ? hour24 - 12 : hour24 === 0 ? 12 : hour24;
  return `${hour12}.${minStr}`;
}

export function VisitPage() {
  const istTime = useLondonTime();
  const dateStrip = useMemo(() => generateDateStrip(30), []);
  const firstDay = dateStrip[0];

  const [date, setDate] = useState<string>(firstDay?.iso ?? '');
  const [guests, setGuests] = useState<number>(2);
  const [time, setTime] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [confirmed, setConfirmed] = useState<boolean>(false);

  const selectedDay = dateStrip.find((d) => d.iso === date);
  const timeSlots = useMemo(
    () => (selectedDay ? getIstTimeSlots(selectedDay.weekday) : []),
    [selectedDay]
  );

  const shopfrontPhoto = PHOTO_BY_ID['footer-shopfront'];

  const handleSelectDate = (nextIso: string, weekday: number) => {
    setDate(nextIso);
    setConfirmed(false);
    const nextSlots = getIstTimeSlots(weekday);
    if (!nextSlots.includes(time)) {
      setTime('');
    }
    setErrors((prev) => ({ ...prev, date: undefined, time: undefined }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateVisitForm({
      date,
      time,
      guests,
      name,
      notes,
    });

    const filteredErrors: Partial<Record<FieldName, string>> = { ...result.errors };
    if (
      filteredErrors.date &&
      filteredErrors.date.toLowerCase().includes('closed on mondays')
    ) {
      delete filteredErrors.date;
    }

    if (Object.keys(filteredErrors).length > 0) {
      setErrors(filteredErrors);
      setConfirmed(false);
      return;
    }

    setErrors({});
    setConfirmed(true);
  };

  const handleReset = () => {
    setConfirmed(false);
  };

  return (
    <main className="min-h-screen bg-[#f5f0e8] text-[#1b1512]">
      {/* Hero Band */}
      <section className="tex bg-[#931810] text-[#f3ece0] pt-[116px] md:pt-[144px] pb-[52px] md:pb-[80px] px-[16px] md:px-[24px]">
        <div className="mx-auto max-w-[1400px]">
          <p className="text-[11px] uppercase tracking-[0.7px] text-[#f3ece0]/75 mb-4">
            RESERVATIONS &amp; HOURS · {RESTAURANT_INFO.address.postcode}
          </p>
          <Reveal
            as="h1"
            variant="word-split"
            text="Book a table"
            className="text-[56px] sm:text-[84px] lg:text-[144px] font-medium leading-[0.9] tracking-[-0.055em] text-[#f3ece0]"
          />
          <div className="mt-8 md:mt-12 flex flex-col md:flex-row md:items-end justify-between gap-6 border-t border-[#f3ece029] pt-6">
            <p className="text-[17px] md:text-[19px] leading-[1.55] text-[#f3ece0]/90 max-w-[540px]">
              Family dining for up to eight online at {RESTAURANT_INFO.name}, Gollapudi,
              Vijayawada. Listed hours: Mon–Sun, 11:00 AM – 10:30 PM (unconfirmed).
            </p>
            <a href="#book" className="ul text-[15px] font-medium text-[#f3ece0] w-fit shrink-0">
              Jump to booking
            </a>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section
        id="book"
        className="bg-[#f5f0e8] text-[#1b1512] py-[56px] md:py-[88px] px-[16px] md:px-[24px] scroll-mt-[88px]"
      >
        <div className="mx-auto max-w-[1180px]">
          <div className="rounded-[24px] bg-[#15100e] text-[#f3ece0] p-6 sm:p-8 md:p-12 border border-[#f3ece014]">
            <p className="text-[11px] uppercase tracking-[0.7px] text-[#f3ece0]/55 mb-2">
              RESERVE
            </p>
            <Reveal
              as="h2"
              variant="word-split"
              text="Pick a day, a time and who's coming."
              className="text-[32px] sm:text-[40px] md:text-[52px] font-medium leading-[0.96] tracking-[-0.045em] text-[#f3ece0] max-w-[700px]"
            />

            <div className="mt-6 rounded-[12px] bg-[#ffffff08] border border-[#f3ece01a] px-4 py-2.5 text-[12px] leading-[1.5] text-[#f3ece0]/75">
              <strong>Demonstration booking:</strong> No live reservation backend is
              connected. Confirmations are generated locally in your browser.
            </div>

            {confirmed ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-8 rounded-[18px] bg-[#ffffff08] border border-[#f3ece024] p-6 md:p-8"
              >
                <div className="flex items-center gap-2.5 text-[#58c47e] text-[12px] font-medium uppercase tracking-[0.6px]">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Demo booking confirmed (no live reservation backend)</span>
                </div>
                <h3 className="mt-3 text-[28px] font-medium tracking-[-0.03em] text-[#f3ece0]">
                  See you soon, {name.trim()}.
                </h3>

                <dl className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-[14px] bg-[#0d0a09] border border-[#f3ece01a] p-4 text-[14px]">
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.6px] text-[#f3ece0]/55">
                      Day
                    </dt>
                    <dd className="mt-1 font-medium text-[#f3ece0]">
                      {selectedDay ? selectedDay.label : date}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.6px] text-[#f3ece0]/55">
                      Time (IST)
                    </dt>
                    <dd className="mt-1 font-medium text-[#f3ece0]">
                      {formatSlotLabel(time)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.6px] text-[#f3ece0]/55">
                      Party
                    </dt>
                    <dd className="mt-1 font-medium text-[#f3ece0]">
                      {guests} {guests === 1 ? 'guest' : 'guests'}
                    </dd>
                  </div>
                </dl>

                {notes.trim() && (
                  <p className="mt-4 text-[14px] text-[#f3ece0]/75">
                    <strong className="text-[#f3ece0]">Notes:</strong> {notes.trim()}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleReset}
                  className="mt-6 inline-flex items-center h-[46px] px-6 rounded-full bg-[#f3ece0] text-[#15100e] hover:bg-[#ffffff] text-[14px] font-medium transition-colors"
                >
                  Make another booking
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-8">
                {/* Day Row */}
                <div className="border-t border-[#f3ece018] pt-7 grid grid-cols-1 lg:grid-cols-[120px_1fr] gap-4 lg:gap-8 items-start">
                  <div className="flex items-baseline justify-between lg:block">
                    <label
                      id="visit-date-label"
                      className="text-[11px] uppercase tracking-[0.7px] text-[#f3ece0]/55 lg:pt-3 block"
                    >
                      Day
                    </label>
                    {selectedDay && (
                      <span className="text-[13px] font-medium text-[#f3ece0]/80 lg:mt-1.5 block">
                        {selectedDay.label}
                      </span>
                    )}
                  </div>

                  <div className="min-w-0">
                    <div
                      role="group"
                      aria-labelledby="visit-date-label"
                      className="flex gap-2 overflow-x-auto pb-2"
                    >
                      {dateStrip.map((day) => {
                        const selected = day.iso === date;
                        return (
                          <button
                            key={day.iso}
                            type="button"
                            onClick={() => handleSelectDate(day.iso, day.weekday)}
                            aria-pressed={selected}
                            aria-label={day.label}
                            className={`shrink-0 min-w-[78px] rounded-[14px] px-3 py-2.5 border text-left transition-colors ${
                              selected
                                ? 'bg-[#931810] border-[#931810] text-[#f3ece0]'
                                : 'bg-[#ffffff06] border-[#f3ece024] text-[#f3ece0] hover:border-[#f3ece066]'
                            }`}
                          >
                            <span
                              className={`block text-[11px] uppercase tracking-[0.5px] ${
                                selected ? 'text-[#f3ece0]/85' : 'text-[#f3ece0]/55'
                              }`}
                            >
                              {day.dayName}
                            </span>
                            <span className="block text-[18px] font-medium leading-tight mt-0.5">
                              {day.dayNumber}
                            </span>
                            <span
                              className={`block text-[11px] ${
                                selected ? 'text-[#f3ece0]/85' : 'text-[#f3ece0]/55'
                              }`}
                            >
                              {day.monthShort}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    {errors.date && (
                      <p role="alert" className="mt-2 text-[13px] text-[#ff8a80]">
                        {errors.date}
                      </p>
                    )}
                  </div>
                </div>

                {/* Guests Row */}
                <div className="border-t border-[#f3ece018] pt-7 grid grid-cols-1 lg:grid-cols-[120px_1fr] gap-4 lg:gap-8 items-start">
                  <label
                    id="visit-guests-label"
                    className="text-[11px] uppercase tracking-[0.7px] text-[#f3ece0]/55 lg:pt-3"
                  >
                    Guests
                  </label>

                  <div className="min-w-0">
                    <div
                      role="group"
                      aria-labelledby="visit-guests-label"
                      className="flex flex-wrap gap-2.5"
                    >
                      {GUEST_OPTIONS.map((count) => {
                        const selected = guests === count;
                        return (
                          <button
                            key={count}
                            type="button"
                            onClick={() => {
                              setGuests(count);
                              setErrors((prev) => ({ ...prev, guests: undefined }));
                            }}
                            aria-pressed={selected}
                            className={`w-[42px] h-[42px] rounded-full border text-[14px] font-medium transition-colors inline-flex items-center justify-center ${
                              selected
                                ? 'bg-[#f3ece0] text-[#15100e] border-[#f3ece0]'
                                : 'bg-transparent text-[#f3ece0] border-[#f3ece028] hover:border-[#f3ece080]'
                            }`}
                          >
                            {count}
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-2.5 text-[13px] text-[#f3ece0]/55">
                      For groups of 9 or more, phone confirmation is{' '}
                      {RESTAURANT_INFO.contact.phone.toLowerCase()}.
                    </p>
                    {errors.guests && (
                      <p role="alert" className="mt-2 text-[13px] text-[#ff8a80]">
                        {errors.guests}
                      </p>
                    )}
                  </div>
                </div>

                {/* Time Row */}
                <div className="border-t border-[#f3ece018] pt-7 grid grid-cols-1 lg:grid-cols-[120px_1fr] gap-4 lg:gap-8 items-start">
                  <label
                    id="visit-time-label"
                    className="text-[11px] uppercase tracking-[0.7px] text-[#f3ece0]/55 lg:pt-3"
                  >
                    Time (IST)
                  </label>

                  <div className="min-w-0">
                    <div
                      role="group"
                      aria-labelledby="visit-time-label"
                      className="flex flex-wrap gap-2"
                    >
                      {timeSlots.map((slot) => {
                        const selected = time === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => {
                              setTime(slot);
                              setErrors((prev) => ({ ...prev, time: undefined }));
                            }}
                            aria-pressed={selected}
                            className={`h-[40px] px-4 rounded-full border text-[14px] font-medium tabular-nums transition-colors ${
                              selected
                                ? 'bg-[#f3ece0] text-[#15100e] border-[#f3ece0]'
                                : 'bg-transparent text-[#f3ece0] border-[#f3ece028] hover:border-[#f3ece080]'
                            }`}
                          >
                            {formatSlotLabel(slot)}
                          </button>
                        );
                      })}
                    </div>
                    {errors.time && (
                      <p role="alert" className="mt-2 text-[13px] text-[#ff8a80]">
                        {errors.time}
                      </p>
                    )}
                  </div>
                </div>

                {/* You Row */}
                <div className="border-t border-[#f3ece018] pt-7 grid grid-cols-1 lg:grid-cols-[120px_1fr] gap-4 lg:gap-8 items-start">
                  <div className="text-[11px] uppercase tracking-[0.7px] text-[#f3ece0]/55 lg:pt-3">
                    You
                  </div>

                  <div className="min-w-0 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="visit-name"
                        className="block text-[11px] uppercase tracking-[0.6px] text-[#f3ece0]/55 mb-1"
                      >
                        Your name
                      </label>
                      <input
                        id="visit-name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Karthik Reddy"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'visit-name-error' : undefined}
                        className="w-full bg-transparent border-0 border-b border-[#f3ece02e] focus:border-[#f3ece0] focus:outline-none rounded-none px-0 py-2.5 text-[16px] text-[#f3ece0] placeholder:text-[#f3ece0]/35 transition-colors"
                      />
                      {errors.name && (
                        <p
                          id="visit-name-error"
                          role="alert"
                          className="mt-2 text-[13px] text-[#ff8a80]"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="visit-notes"
                        className="block text-[11px] uppercase tracking-[0.6px] text-[#f3ece0]/55 mb-1"
                      >
                        Anything we should know?
                      </label>
                      <input
                        id="visit-notes"
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Family seating, spice preference, or celebration"
                        className="w-full bg-transparent border-0 border-b border-[#f3ece02e] focus:border-[#f3ece0] focus:outline-none rounded-none px-0 py-2.5 text-[16px] text-[#f3ece0] placeholder:text-[#f3ece0]/35 transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {/* Bottom Summary Bar */}
                <div className="rounded-[16px] bg-[#ffffff0a] border border-[#f3ece01a] px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-[14px] text-[#f3ece0]/85 min-w-0">
                    {selectedDay ? selectedDay.label : 'Pick a day'} · {guests}{' '}
                    {guests === 1 ? 'guest' : 'guests'} ·{' '}
                    {time ? `${formatSlotLabel(time)} IST` : 'pick a time'}
                  </p>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 h-[46px] px-6 rounded-full bg-[#f3ece0] text-[#15100e] hover:bg-[#ffffff] text-[14px] font-medium transition-colors shrink-0"
                  >
                    <span>Request this table</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Opening hours */}
      <section className="bg-[#fbf8f3] text-[#1b1512] py-[56px] md:py-[84px] px-[16px] md:px-[24px]">
        <div className="mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 min-w-0">
            <p className="text-[11px] uppercase tracking-[0.7px] text-[#6c6157] mb-3">
              SERVICE TIMES
            </p>
            <Reveal
              as="h2"
              variant="word-split"
              text="Opening hours."
              className="text-[36px] sm:text-[44px] md:text-[57.6px] font-medium leading-[0.96] tracking-[-0.05em] text-[#1b1512]"
            />

            {/* Live IST Service Indicator */}
            <div className="mt-6 rounded-[18px] bg-[#f5f0e8] border border-[#1b15121f] p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    aria-hidden="true"
                    className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                      istTime.isOpen ? 'bg-[#2d8a4e]' : 'bg-[#8a7f76]'
                    }`}
                  />
                  <span className="text-[15px] font-medium text-[#1b1512] truncate">
                    {istTime.statusLabel} · {istTime.statusDetail}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[13px] text-[#6c6157] shrink-0">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{istTime.timeShort} IST in Vijayawada</span>
                </span>
              </div>

              <div
                aria-hidden="true"
                className="relative w-full h-[8px] mt-4 rounded-full bg-[#18180c15]"
              >
                <div
                  className="absolute top-0 h-[8px] rounded-full bg-[#1b141140]"
                  style={{ left: '0%', width: '100%' }}
                />
                <div
                  className="absolute -top-[4px] w-[2px] h-[16px] rounded-[2px] bg-[#1b1512]"
                  style={{ left: `calc(${istTime.progressPercent}% - 1px)` }}
                />
              </div>
              <div
                aria-hidden="true"
                className="flex justify-between mt-2 text-[11px] text-[#6c6157]"
              >
                <span>11:00 AM</span>
                <span>4:45 PM</span>
                <span>10:30 PM</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 min-w-0">
            <ul className="divide-y divide-[#1b15121f] border-y border-[#1b15121f]">
              {OPENING_HOURS.map((row) => (
                <li
                  key={row.days}
                  className="py-5 flex flex-wrap items-baseline justify-between gap-4 text-[18px] md:text-[22px]"
                >
                  <span className="font-medium text-[#1b1512]">{row.days}</span>
                  <div className="flex items-baseline gap-3 text-right">
                    {row.note && (
                      <span className="text-[12px] uppercase tracking-[0.6px] px-2.5 py-0.5 rounded-full bg-[#e7dfd2] text-[#1b1512]">
                        {row.note}
                      </span>
                    )}
                    <span className="text-[#6c6157]">{row.hours}</span>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[13px] text-[#6c6157]">
              Mon–Sun: 11:00 AM – 10:30 PM (unconfirmed). Hours are pending owner confirmation.
            </p>
          </div>
        </div>
      </section>

      {/* Find us in Gollapudi */}
      <section className="bg-[#ffffff] text-[#1b1512] py-[56px] md:py-[88px] px-[16px] md:px-[24px]">
        <div className="mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 min-w-0 space-y-6">
            <p className="text-[11px] uppercase tracking-[0.7px] text-[#6c6157]">FIND US</p>
            <Reveal
              as="h2"
              variant="word-split"
              text={RESTAURANT_INFO.address.transit}
              className="text-[36px] sm:text-[44px] md:text-[57.6px] font-medium leading-[0.96] tracking-[-0.05em] text-[#1b1512]"
            />

            <div className="space-y-4 pt-2 text-[16px] leading-[1.6] text-[#1b1512]">
              <p className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#931810] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {RESTAURANT_INFO.name}
                  <br />
                  {RESTAURANT_INFO.address.full}
                </span>
              </p>

              <p className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#931810] shrink-0" aria-hidden="true" />
                <span>Phone: {RESTAURANT_INFO.contact.phone}</span>
              </p>

              <p className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#931810] shrink-0" aria-hidden="true" />
                <span>Email: {RESTAURANT_INFO.contact.email}</span>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 min-w-0">
            <PlaceholderPhoto
              alt={
                shopfrontPhoto?.alt ??
                'Illustrative demo photography for Varnam Kitchen & Family Restaurant in Gollapudi, Vijayawada'
              }
              ratio={shopfrontPhoto?.aspectRatio ?? '1800 / 1349'}
              label="Illustrative demo photography · Gollapudi, Vijayawada"
              tone="dark"
              className="w-full rounded-[20px]"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
