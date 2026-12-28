import { Link } from 'react-router-dom';
import { PeriyarEmblem, PeriyarScript } from './PeriyarWordmark';
import { PlaceholderPhoto } from './PlaceholderPhoto';
import { Reveal } from './Reveal';

export interface PeriyarFooterProps {
  timeStr?: string;
  isOpen?: boolean;
  statusText?: string;
  progressPct?: number;
}

const FOOTER_PAGES = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Story', to: '/story' },
  { label: 'Private dining', to: '/private-dining' },
  { label: 'Book a table', to: '/visit#book' },
] as const;

const OPENING_HOURS = [
  { day: 'Mon–Sun', hours: '11:00 AM – 10:30 PM (unconfirmed)' },
] as const;

export function PeriyarFooter({
  timeStr = '00:00',
  isOpen = false,
  statusText = 'Closed, opens 11:00 AM',
  progressPct = 0,
}: PeriyarFooterProps) {
  const clampedPct = Math.max(0, Math.min(100, progressPct));

  return (
    <footer className="ft3 bg-[#f5f0e8] px-[12px] md:px-[20px] pb-[20px]">
      <div className="mx-auto max-w-[1400px]">
        {/* Pre-footer CTA card (.fcta) */}
        <div className="fcta bg-[#ffffff] rounded-t-[28px] p-[14px] md:p-[20px] grid grid-cols-1 lg:grid-cols-[minmax(0,489fr)_minmax(0,856fr)] gap-[14px]">
          <div className="fcd relative overflow-hidden bg-[#15100e] rounded-[20px] p-[28px] md:p-[43.2px] flex flex-col justify-end min-h-[480px] lg:min-h-[680px]">
            <PeriyarEmblem
              animate
              className="pointer-events-none select-none absolute -top-[18px] -right-[24px] w-[280px] md:w-[420px] h-auto text-[#a81c12]"
            />

            <div className="relative z-10 flex flex-col gap-5">
              <Reveal
                as="h2"
                variant="word-split"
                text="Andhra warmth, served to the table."
                className="text-[40px] md:text-[57.6px] font-medium leading-[0.95] tracking-[-0.055em] text-[#f3ece0] max-w-[403px]"
              />
              <Reveal as="p" delay={0.08} className="text-[16px] md:text-[17px] leading-[1.6] text-[#f4ece0b3] max-w-[361px]">
                Mylurai Centre, 10-22, Y-Junction, Gollapudi, Vijayawada.
              </Reveal>
              <div className="flex flex-wrap items-center gap-[10px] pt-1">
                <Link
                  to="/visit#book"
                  className="inline-flex items-center justify-center bg-[#f3ece0] text-[#1b1512] hover:bg-[#fbf8f3] hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-300 rounded-full h-[48px] px-[22px] text-[15px] font-medium focus-visible:outline-2 focus-visible:outline-[#f3ece0] focus-visible:outline-offset-2"
                >
                  <span className="rl">
                    <span>Book a table</span>
                    <span aria-hidden="true">Book a table</span>
                  </span>
                </Link>
                <Link
                  to="/menu"
                  className="inline-flex items-center justify-center text-[#f3ece0] hover:bg-[#ffffff14] hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-300 rounded-full h-[48px] px-[22px] text-[15px] font-medium shadow-[inset_0_0_0_1px_#f3ece0] focus-visible:outline-2 focus-visible:outline-[#f3ece0] focus-visible:outline-offset-2"
                >
                  <span className="rl">
                    <span>See the menu</span>
                    <span aria-hidden="true">See the menu</span>
                  </span>
                </Link>
              </div>
            </div>
          </div>

          <PlaceholderPhoto
            ratio="1247 / 713"
            tone="dark"
            alt="Varnam Kitchen & Family Restaurant at dusk"
            label="Varnam Kitchen & Family Restaurant at dusk"
            className="w-full h-full min-h-[400px] lg:min-h-[680px] lg:[aspect-ratio:auto] rounded-[20px]"
          />
        </div>

        {/* Textured crimson footer body (.fbody.tex) */}
        <div className="fbody tex bg-[#931810] rounded-b-[28px] px-[22px] md:px-[43.2px] pt-[48px] md:pt-[72px] pb-[20px] text-[#f3ece0]">
          <div className="fgrid grid grid-cols-1 lg:grid-cols-[minmax(0,499fr)_minmax(0,399fr)_minmax(0,300fr)] gap-[40px] lg:gap-[57.6px]">
            {/* Column 1: Statement & Contact */}
            <div className="min-w-0 flex flex-col justify-between gap-10">
              <Reveal
                as="h2"
                variant="word-split"
                text="Varnam Kitchen & Family Restaurant, Gollapudi."
                className="text-[36px] md:text-[49px] font-medium leading-[1] tracking-[-0.049em] text-[#f3ece0] max-w-[461px]"
              />

              <div className="flex flex-col gap-1">
                <p className="lb text-[11px] leading-[1.6] tracking-[0.7px] uppercase text-[#f3ece0] opacity-70 mb-1">
                  CONTACT
                </p>
                <p className="text-[18px] md:text-[20px] leading-[1.6] tracking-[-0.3px] text-[#f3ece0]">
                  Phone: Pending owner confirmation
                </p>
              </div>
            </div>

            {/* Column 2: Pages & Address */}
            <div className="min-w-0 flex flex-col justify-between gap-8">
              <div>
                <p className="lb text-[11px] leading-[1.6] tracking-[0.7px] uppercase text-[#f3ece0] opacity-70 mb-[10px]">
                  PAGES
                </p>
                <nav className="pills flex flex-col items-start gap-[6px]" aria-label="Footer navigation">
                  {FOOTER_PAGES.map((item) => (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="inline-flex items-center rounded-full border border-[#f3ece0] px-[14px] py-[5px] text-[16px] font-medium leading-[1.2] text-[#f3ece0] hover:bg-[#f3ece0] hover:text-[#1b1512] transition-colors focus-visible:outline-2 focus-visible:outline-[#f3ece0] focus-visible:outline-offset-2"
                    >
                      <span className="rl">
                        <span>{item.label}</span>
                        <span aria-hidden="true">{item.label}</span>
                      </span>
                    </Link>
                  ))}
                </nav>
              </div>

              <div>
                <p className="lb text-[11px] leading-[1.6] tracking-[0.7px] uppercase text-[#f3ece0] opacity-70 mb-[6px]">
                  FIND US
                </p>
                <p className="text-[15px] leading-[1.6] text-[#f3ece0]">
                  Mylurai Centre, 10-22, Y-Junction, Gollapudi, Vijayawada, AP 521225
                </p>
              </div>
            </div>

            {/* Column 3: Hours & Live Vijayawada Status Card */}
            <div className="fhrs min-w-0 bg-[#f3ece0] text-[#1b1512] rounded-[20px] p-[20px] flex flex-col justify-between">
              <div>
                <p className="lb text-[11px] leading-[1.6] tracking-[0.7px] uppercase text-[#1b1512] opacity-70 mb-[10px]">
                  HOURS
                </p>
                <ul className="m-0 p-0 list-none">
                  {OPENING_HOURS.map((row) => (
                    <li
                      key={row.day}
                      className="flex items-center justify-between gap-[12px] py-[7px] border-b border-[#18181020] text-[14px] leading-[1.6]"
                    >
                      <span className="text-[#1b1512] shrink-0">{row.day}</span>
                      <span className="text-[#6c6157] text-right">{row.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                to="/visit"
                aria-label={`${statusText}, ${timeStr} in Vijayawada. View opening hours and visit details.`}
                className="live lt mt-[18px] block rounded-[16px] px-[16px] pt-[14px] pb-[12px] bg-[#18180c0d] hover:bg-[#18180c14] transition-colors focus-visible:outline-2 focus-visible:outline-[#1b1512]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="lv1 flex items-center gap-[9px] min-w-0">
                    <span
                      aria-hidden="true"
                      className={`ldot shrink-0 w-[9px] h-[9px] rounded-full ${
                        isOpen ? 'bg-[#2d8a4e]' : 'bg-[#8a7f76]'
                      }`}
                    />
                    <b className="ltxt font-medium text-[14px] leading-[1.6] text-[#1b1512] truncate">
                      {statusText}
                    </b>
                  </span>
                  <span className="text-[12px] font-light tracking-[-0.02em] text-[#6c6157] shrink-0">
                    {timeStr}
                  </span>
                </div>

                {/* Service window progress bar (11am -> 10.30pm) */}
                <span
                  aria-hidden="true"
                  className="lbar relative block w-full h-[8px] mt-[10px] rounded-full bg-[#18180c15]"
                >
                  <i
                    className="absolute top-0 h-[8px] rounded-full bg-[#1b141166]"
                    style={{ left: '0%', width: '100%' }}
                  />
                  <i
                    className="lnow absolute -top-[5px] w-[2px] h-[18px] rounded-[2px] bg-[#1b1512] transition-all duration-300"
                    style={{ left: `calc(${clampedPct}% - 1px)` }}
                  />
                </span>

                <span
                  aria-hidden="true"
                  className="ltk flex items-center justify-between mt-[8px] text-[11px] leading-[1.6] text-[#1b1512] opacity-60"
                >
                  <span>11am</span>
                  <span>5pm</span>
                  <span>10.30pm</span>
                </span>
              </Link>
            </div>
          </div>

          {/* Full-width footer wordmark */}
          <div className="fbig mt-[48px] md:mt-[72px]">
            <PeriyarScript className="w-full h-auto text-[#f3ece0]" />
          </div>

          {/* Copyright & demo notice */}
          <div className="flg mt-[24px] flex flex-wrap items-center justify-between gap-[14px] text-[11px] leading-[1.6] tracking-[0.4px] uppercase text-[#f3ece0] opacity-75">
            <span>© 2026 VARNAM KITCHEN &amp; FAMILY RESTAURANT</span>
            <span>DEMO SITE: PRICES, PHONE &amp; HOURS PENDING OWNER CONFIRMATION · ILLUSTRATIVE IMAGERY.</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
