import { useMemo, useState, type FormEvent } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { PlaceholderPhoto } from '../components/PlaceholderPhoto';
import { Reveal } from '../components/Reveal';
import {
  PHOTO_BY_ID,
  PRIVATE_DINING_FORMATS,
  RESTAURANT_INFO,
  type PrivateDiningFormat,
} from '../data/periyar';
import { generateDateStrip } from '../utils/dates';
import { validatePrivateDiningForm } from '../utils/validation';

type FieldName = 'format' | 'date' | 'guests' | 'name' | 'email';
type FormatOptionId = PrivateDiningFormat['id'] | 'unsure';

const FORMAT_PHOTO_MAP: Record<PrivateDiningFormat['id'], string> = {
  sadya: 'card-feast',
  feast: 'card-dinner',
  'whole-room': 'card-private',
};

const FORMAT_CARDS: Array<{
  id: FormatOptionId;
  title: string;
  subtitle: string;
}> = [
  ...PRIVATE_DINING_FORMATS.map((format) => ({
    id: format.id as FormatOptionId,
    title: format.name,
    subtitle: `${format.priceLabel} · ${format.minGuests}–${format.maxGuests}`,
  })),
  { id: 'unsure', title: 'Not sure yet', subtitle: 'We’ll suggest a spread' },
];

export function PrivateDiningPage() {
  const dateStrip = useMemo(() => generateDateStrip(30), []);

  const [formatId, setFormatId] = useState<FormatOptionId>('feast');
  const [date, setDate] = useState<string>(dateStrip[0]?.iso ?? '');
  const [guests, setGuests] = useState<number>(12);
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const activeFormatSpec =
    formatId === 'unsure'
      ? null
      : PRIVATE_DINING_FORMATS.find((item) => item.id === formatId) ??
        PRIVATE_DINING_FORMATS[0];

  const activeFormatLabel =
    FORMAT_CARDS.find((item) => item.id === formatId)?.title ?? 'Group feast';

  const selectedDay = dateStrip.find((d) => d.iso === date);

  const handleSelectFormat = (nextId: FormatOptionId, scrollToForm = false) => {
    setFormatId(nextId);
    setSubmitted(false);
    const nextSpec =
      nextId === 'unsure'
        ? null
        : PRIVATE_DINING_FORMATS.find((f) => f.id === nextId);
    if (nextSpec) {
      setGuests((prev) => {
        if (prev < nextSpec.minGuests) return nextSpec.minGuests;
        if (prev > nextSpec.maxGuests) return nextSpec.maxGuests;
        return prev;
      });
    }
    setErrors((prev) => ({ ...prev, format: undefined, guests: undefined }));
    if (scrollToForm) {
      document.getElementById('enquire')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationFormat: PrivateDiningFormat['id'] =
      formatId === 'unsure' ? 'feast' : formatId;
    const validationGuests =
      formatId === 'unsure' && guests >= 6 && guests <= 60 ? 12 : guests;

    const result = validatePrivateDiningForm({
      format: validationFormat,
      date,
      guests: validationGuests,
      name,
      email,
      notes,
    });

    const nextErrors: Partial<Record<FieldName, string>> = { ...result.errors };
    if (formatId === 'unsure' && (guests < 6 || guests > 60)) {
      nextErrors.guests = 'Guest count must be between 6 and 60 seated.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitted(false);
      return;
    }

    setErrors({});
    setSubmitted(true);
    setCopied(false);
  };

  const summaryText = [
    `${RESTAURANT_INFO.name} — Private Dining Enquiry (Demo)`,
    `Format: ${
      activeFormatSpec
        ? `${activeFormatLabel} (${activeFormatSpec.priceLabel})`
        : activeFormatLabel
    }`,
    `Date: ${selectedDay ? `${selectedDay.label} (${selectedDay.iso})` : date}`,
    `Guests: ${guests} seated`,
    `Name: ${name.trim()}`,
    `Email: ${email.trim()}`,
    notes.trim() ? `Notes: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const handleCopySummary = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(summaryText);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setCopied(false);
  };

  return (
    <main className="min-h-screen bg-[#f5f0e8] text-[#1b1512]">
      {/* Hero Band */}
      <section className="tex bg-[#931810] text-[#f3ece0] pt-[116px] md:pt-[144px] pb-[52px] md:pb-[80px] px-[16px] md:px-[24px]">
        <div className="mx-auto max-w-[1400px]">
          <p className="text-[11px] uppercase tracking-[0.7px] text-[#f3ece0]/75 mb-4">
            PRIVATE DINING · {RESTAURANT_INFO.address.postcode}
          </p>
          <Reveal
            as="h1"
            variant="word-split"
            text="Private dining"
            className="text-[56px] sm:text-[84px] lg:text-[144px] font-medium leading-[0.9] tracking-[-0.055em] text-[#f3ece0]"
          />
          <div className="mt-8 md:mt-12 flex flex-col md:flex-row md:items-end justify-between gap-6 border-t border-[#f3ece029] pt-6">
            <p className="text-[17px] md:text-[19px] leading-[1.55] text-[#f3ece0]/90 max-w-[540px]">
              Traditional Andhra family meals, biryani &amp; grill group feasts, or family
              celebrations at Mylurai Centre, 10-22, Y-Junction, Gollapudi, Vijayawada, AP 521225.
            </p>
            <a
              href="#enquire"
              className="ul text-[15px] font-medium text-[#f3ece0] w-fit shrink-0"
            >
              Enquire below
            </a>
          </div>
        </div>
      </section>

      {/* Three ways to take a table */}
      <section className="bg-[#fbf8f3] text-[#1b1512] py-[56px] md:py-[88px] px-[16px] md:px-[24px]">
        <div className="mx-auto max-w-[1400px]">
          <p className="text-[11px] uppercase tracking-[0.7px] text-[#6c6157] mb-3">
            FORMATS
          </p>
          <Reveal
            as="h2"
            variant="word-split"
            text="Three ways to gather."
            className="text-[36px] sm:text-[44px] md:text-[57.6px] font-medium leading-[0.96] tracking-[-0.05em] text-[#1b1512] max-w-[680px]"
          />

          <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-[18px] md:gap-[22px]">
            {PRIVATE_DINING_FORMATS.map((format, idx) => {
              const photo = PHOTO_BY_ID[FORMAT_PHOTO_MAP[format.id]];
              const isSelected = format.id === formatId;
              return (
                <Reveal
                  key={format.id}
                  delay={idx * 0.09}
                  className="min-w-0 flex"
                >
                  <article
                    className={`min-w-0 w-full flex flex-col justify-between rounded-[20px] p-4 md:p-5 border transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg ${
                      isSelected
                        ? 'bg-[#ffffff] border-[#1b1512]'
                        : 'bg-[#f5f0e8] border-[#1b15121f]'
                    }`}
                  >
                    <div>
                      <PlaceholderPhoto
                        alt={photo?.alt ?? format.name}
                        ratio={photo?.aspectRatio ?? '1344 / 1800'}
                        label={`0${idx + 1} · ${format.name} (Demo)`}
                        tone={idx === 0 ? 'terracotta' : idx === 1 ? 'warm' : 'dark'}
                        className="w-full min-h-[280px] rounded-[14px]"
                      />

                      <div className="mt-5 flex items-baseline justify-between gap-3">
                        <h3 className="text-[28px] md:text-[32px] font-medium leading-[1.05] tracking-[-0.04em] text-[#1b1512]">
                          {format.name}
                        </h3>
                        <span className="text-[13px] font-medium text-[#931810] shrink-0">
                          {format.priceLabel}
                        </span>
                      </div>

                      <p className="mt-1 text-[13px] uppercase tracking-[0.5px] text-[#6c6157]">
                        {format.minGuests}–{format.maxGuests} guests · {format.tagline}
                      </p>

                      <p className="mt-3 text-[15px] leading-[1.6] text-[#1b1512]/85">
                        {format.description}
                      </p>

                      <ul className="mt-4 pt-4 border-t border-[#1b15121a] space-y-1.5 text-[14px] text-[#6c6157]">
                        {format.includes.map((line) => (
                          <li key={line} className="flex items-start gap-2">
                            <span aria-hidden="true" className="text-[#c2603a] mt-0.5">
                              ·
                            </span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSelectFormat(format.id, true)}
                      className={`mt-6 w-full h-[46px] rounded-full text-[14px] font-medium transition-colors ${
                        isSelected
                          ? 'bg-[#1b1512] text-[#f3ece0]'
                          : 'bg-[#ffffff] text-[#1b1512] border border-[#1b15122e] hover:bg-[#1b1512] hover:text-[#f3ece0]'
                      }`}
                    >
                      {isSelected ? `Selected: ${format.name}` : `Enquire for ${format.name}`}
                    </button>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Group dining, in numbers */}
      <section className="tex bg-[#931810] text-[#f3ece0] py-[56px] md:py-[84px] px-[16px] md:px-[24px]">
        <div className="mx-auto max-w-[1400px]">
          <p className="text-[11px] uppercase tracking-[0.7px] text-[#f3ece0]/75 mb-3">
            CAPACITY
          </p>
          <Reveal
            as="h2"
            variant="word-split"
            text="Group dining, in numbers."
            className="text-[36px] sm:text-[44px] md:text-[57.6px] font-medium leading-[0.96] tracking-[-0.05em] text-[#f3ece0]"
          />

          <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 border-t border-[#f3ece029] pt-8">
            <div className="min-w-0">
              <div className="text-[64px] md:text-[88px] font-medium leading-[0.9] tracking-[-0.05em]">
                <AnimatedNumber value={60} />
              </div>
              <p className="mt-3 text-[18px] font-medium text-[#f3ece0]">
                Family celebration
              </p>
              <p className="mt-1 text-[15px] leading-[1.55] text-[#f3ece0]/80">
                Large group dining arrangements at Mylurai Centre, Y-Junction (capacity
                subject to owner confirmation).
              </p>
            </div>

            <div className="min-w-0">
              <div className="text-[64px] md:text-[88px] font-medium leading-[0.9] tracking-[-0.05em]">
                <AnimatedNumber value={40} />
              </div>
              <p className="mt-3 text-[18px] font-medium text-[#f3ece0]">Group feast</p>
              <p className="mt-1 text-[15px] leading-[1.55] text-[#f3ece0]/80">
                Guests for a sharing spread of starters, Kodi Vepudu, biryanis and curries.
              </p>
            </div>

            <div className="min-w-0">
              <div className="text-[64px] md:text-[88px] font-medium leading-[0.9] tracking-[-0.05em]">
                <AnimatedNumber value={24} />
              </div>
              <p className="mt-3 text-[18px] font-medium text-[#f3ece0]">Family meals</p>
              <p className="mt-1 text-[15px] leading-[1.55] text-[#f3ece0]/80">
                Seated together for traditional Andhra vegetarian or non-vegetarian thali spreads.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
      <section
        id="enquire"
        className="bg-[#f5f0e8] text-[#1b1512] py-[56px] md:py-[88px] px-[16px] md:px-[24px] scroll-mt-[88px]"
      >
        <div className="mx-auto max-w-[1180px]">
          <div className="rounded-[24px] bg-[#15100e] text-[#f3ece0] p-6 sm:p-8 md:p-12 border border-[#f3ece014]">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-[0.7px] text-[#f3ece0]/55 mb-2">
                  ENQUIRE
                </p>
                <Reveal
                  as="h2"
                  variant="word-split"
                  text="Tell us about your gathering."
                  className="text-[32px] sm:text-[40px] md:text-[52px] font-medium leading-[0.96] tracking-[-0.045em] text-[#f3ece0]"
                />
              </div>
              <p className="text-[14px] md:text-[15px] leading-[1.55] text-[#f3ece0]/70 max-w-[380px] md:text-right">
                Mylurai Centre, 10-22, Y-Junction, Gollapudi, Vijayawada, AP 521225.
                Contact:{' '}
                <span className="text-[#f3ece0] font-medium">
                  {RESTAURANT_INFO.contact.email}
                </span>
              </p>
            </div>

            <div className="mt-6 rounded-[12px] bg-[#ffffff08] border border-[#f3ece01a] px-4 py-2.5 text-[12px] leading-[1.5] text-[#f3ece0]/75">
              <strong>Demonstration form:</strong> Enquiries are validated and summarised
              locally in your browser and are not sent to a live server.
            </div>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-8 rounded-[18px] bg-[#ffffff08] border border-[#f3ece024] p-6 md:p-8"
              >
                <div className="flex items-center gap-2.5 text-[#58c47e] text-[12px] font-medium uppercase tracking-[0.6px]">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>Demo enquiry prepared (not sent to a live server)</span>
                </div>
                <h3 className="mt-3 text-[28px] font-medium tracking-[-0.03em] text-[#f3ece0]">
                  Thank you, {name.trim()}.
                </h3>
                <p className="mt-1 text-[15px] text-[#f3ece0]/70">
                  Here is your formatted enquiry summary. You can copy it below or edit the
                  details.
                </p>

                <pre className="mt-5 rounded-[14px] bg-[#0d0a09] border border-[#f3ece01a] p-4 text-[14px] leading-[1.6] text-[#f3ece0] whitespace-pre-wrap font-sans overflow-x-auto">
                  {summaryText}
                </pre>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-2 h-[46px] px-6 rounded-full bg-[#f3ece0] text-[#15100e] hover:bg-[#ffffff] text-[14px] font-medium transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Copied enquiry' : 'Copy enquiry'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center h-[46px] px-6 rounded-full border border-[#f3ece033] text-[#f3ece0] hover:bg-[#ffffff12] text-[14px] font-medium transition-colors"
                  >
                    Edit enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-8">
                {/* Format Row */}
                <fieldset className="border-t border-[#f3ece018] pt-7 grid grid-cols-1 lg:grid-cols-[120px_1fr] gap-4 lg:gap-8 items-start">
                  <legend className="sr-only">Format</legend>
                  <div
                    aria-hidden="true"
                    className="text-[11px] uppercase tracking-[0.7px] text-[#f3ece0]/55 lg:pt-3"
                  >
                    Format
                  </div>
                  <div className="min-w-0">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                      {FORMAT_CARDS.map((card) => {
                        const checked = formatId === card.id;
                        return (
                          <label
                            key={card.id}
                            className={`cursor-pointer rounded-[14px] p-4 border transition-colors flex flex-col justify-between gap-2 ${
                              checked
                                ? 'bg-[#931810] border-[#931810] text-[#f3ece0]'
                                : 'bg-transparent border-[#f3ece024] text-[#f3ece0] hover:border-[#f3ece066]'
                            }`}
                          >
                            <input
                              type="radio"
                              name="private-format"
                              value={card.id}
                              checked={checked}
                              onChange={() => handleSelectFormat(card.id)}
                              className="sr-only"
                            />
                            <span className="text-[16px] font-medium leading-snug">
                              {card.title}
                            </span>
                            <span
                              className={`text-[12px] ${
                                checked ? 'text-[#f3ece0]/85' : 'text-[#f3ece0]/55'
                              }`}
                            >
                              {card.subtitle}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                    {errors.format && (
                      <p role="alert" className="mt-2.5 text-[13px] text-[#ff8a80]">
                        {errors.format}
                      </p>
                    )}
                  </div>
                </fieldset>

                {/* Day Row */}
                <div className="border-t border-[#f3ece018] pt-7 grid grid-cols-1 lg:grid-cols-[120px_1fr] gap-4 lg:gap-8 items-start">
                  <div className="flex items-baseline justify-between lg:block">
                    <label
                      id="pd-date-label"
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
                      aria-labelledby="pd-date-label"
                      className="flex gap-2 overflow-x-auto pb-2"
                    >
                      {dateStrip.map((day) => {
                        const selected = day.iso === date;
                        return (
                          <button
                            key={day.iso}
                            type="button"
                            onClick={() => {
                              setDate(day.iso);
                              setErrors((prev) => ({ ...prev, date: undefined }));
                            }}
                            aria-pressed={selected}
                            aria-label={day.label}
                            className={`shrink-0 min-w-[74px] rounded-[14px] px-3 py-2.5 border text-left transition-colors ${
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
                    htmlFor="pd-guests-range"
                    className="text-[11px] uppercase tracking-[0.7px] text-[#f3ece0]/55 lg:pt-3"
                  >
                    Guests
                  </label>

                  <div className="min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
                      <div className="flex items-baseline gap-2.5 shrink-0">
                        <span className="text-[44px] font-light leading-none tracking-[-0.04em] tabular-nums text-[#f3ece0]">
                          {guests}
                        </span>
                        <span className="text-[13px] text-[#f3ece0]/60">
                          {activeFormatSpec
                            ? `seated (${activeFormatSpec.minGuests}–${activeFormatSpec.maxGuests})`
                            : 'seated'}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <input
                          id="pd-guests-range"
                          type="range"
                          min={6}
                          max={60}
                          step={1}
                          value={guests}
                          onChange={(e) => {
                            const parsed = Number.parseInt(e.target.value, 10);
                            setGuests(Number.isNaN(parsed) ? 6 : parsed);
                            setErrors((prev) => ({ ...prev, guests: undefined }));
                          }}
                          aria-invalid={Boolean(errors.guests)}
                          aria-describedby={errors.guests ? 'pd-guests-error' : undefined}
                          className="w-full h-1.5 rounded-full bg-[#f3ece024] accent-[#931810] cursor-pointer"
                        />
                        <div className="mt-2 flex justify-between text-[11px] uppercase tracking-[0.5px] text-[#f3ece0]/50">
                          <span>6</span>
                          <span>60 seated</span>
                        </div>
                      </div>
                    </div>
                    {errors.guests && (
                      <p
                        id="pd-guests-error"
                        role="alert"
                        className="mt-2 text-[13px] text-[#ff8a80]"
                      >
                        {errors.guests}
                      </p>
                    )}
                  </div>
                </div>

                {/* You Row */}
                <div className="border-t border-[#f3ece018] pt-7 grid grid-cols-1 lg:grid-cols-[120px_1fr] gap-4 lg:gap-8 items-start">
                  <div className="text-[11px] uppercase tracking-[0.7px] text-[#f3ece0]/55 lg:pt-3">
                    You
                  </div>

                  <div className="min-w-0 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="pd-name"
                          className="block text-[11px] uppercase tracking-[0.6px] text-[#f3ece0]/55 mb-1"
                        >
                          Your name
                        </label>
                        <input
                          id="pd-name"
                          type="text"
                          autoComplete="name"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value);
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }}
                          placeholder="Lakshmi Rao"
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'pd-name-error' : undefined}
                          className="w-full bg-transparent border-0 border-b border-[#f3ece02e] focus:border-[#f3ece0] focus:outline-none rounded-none px-0 py-2.5 text-[16px] text-[#f3ece0] placeholder:text-[#f3ece0]/35 transition-colors"
                        />
                        {errors.name && (
                          <p
                            id="pd-name-error"
                            role="alert"
                            className="mt-2 text-[13px] text-[#ff8a80]"
                          >
                            {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="pd-email"
                          className="block text-[11px] uppercase tracking-[0.6px] text-[#f3ece0]/55 mb-1"
                        >
                          Your email
                        </label>
                        <input
                          id="pd-email"
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            setErrors((prev) => ({ ...prev, email: undefined }));
                          }}
                          placeholder="lakshmi@example.com"
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'pd-email-error' : undefined}
                          className="w-full bg-transparent border-0 border-b border-[#f3ece02e] focus:border-[#f3ece0] focus:outline-none rounded-none px-0 py-2.5 text-[16px] text-[#f3ece0] placeholder:text-[#f3ece0]/35 transition-colors"
                        />
                        {errors.email && (
                          <p
                            id="pd-email-error"
                            role="alert"
                            className="mt-2 text-[13px] text-[#ff8a80]"
                          >
                            {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="pd-notes"
                        className="block text-[11px] uppercase tracking-[0.6px] text-[#f3ece0]/55 mb-1"
                      >
                        Notes
                      </label>
                      <input
                        id="pd-notes"
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Spice preferences, veg/non-veg split, or celebration details."
                        className="w-full bg-transparent border-0 border-b border-[#f3ece02e] focus:border-[#f3ece0] focus:outline-none rounded-none px-0 py-2.5 text-[16px] text-[#f3ece0] placeholder:text-[#f3ece0]/35 transition-colors"
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <button
                        type="submit"
                        className="inline-flex items-center justify-center gap-2 h-[48px] px-7 rounded-full bg-[#f3ece0] text-[#15100e] hover:bg-[#ffffff] text-[14px] font-medium transition-colors"
                      >
                        <span>Send enquiry</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center gap-2 h-[48px] px-6 rounded-full border border-[#f3ece033] text-[#f3ece0] hover:bg-[#ffffff12] text-[14px] font-medium transition-colors"
                      >
                        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        <span>{copied ? 'Copied' : 'Copy enquiry'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
