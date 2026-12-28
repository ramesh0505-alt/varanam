import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PeriyarHeader } from '../components/PeriyarHeader';
import { PeriyarFooter } from '../components/PeriyarFooter';
import { PlaceholderPhoto } from '../components/PlaceholderPhoto';
import { Reveal } from '../components/Reveal';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { useLondonTime } from '../hooks/useLondonTime';
import {
  PHOTO_BY_ID,
  RESTAURANT_INFO,
  STORY_CHAPTERS,
  STORY_STATS,
} from '../data/periyar';

const EASE_REVEAL = [0.16, 1, 0.3, 1] as const;

export function StoryPage() {
  const london = useLondonTime();
  const prefersReducedMotion = useReducedMotion();
  const [activeChapter, setActiveChapter] = useState<string>(
    STORY_CHAPTERS[0]?.id ?? 'guntur'
  );

  const selectedChapter =
    STORY_CHAPTERS.find((ch) => ch.id === activeChapter) ?? STORY_CHAPTERS[0];
  const selectedPhoto = PHOTO_BY_ID[selectedChapter.photoId];
  const kitchenPhoto = PHOTO_BY_ID['about-kitchen'];
  const roomPhoto = PHOTO_BY_ID['hero-room'];

  return (
    <div className="min-h-screen bg-[#f5f0e8] text-[#1b1512]">
      <PeriyarHeader />

      <main>
        {/* 1) Crimson #931810 .tex hero with 3 staggered floating photos above [ About ] + centered "Our story" */}
        <section className="tex bg-[#931810] text-[#f3ece0] px-[16px] md:px-[20px] pt-[112px] md:pt-[140px] pb-[72px] md:pb-[104px] overflow-hidden">
          <div className="mx-auto max-w-[1400px]">
            {/* 3 Staggered floating photos */}
            <div className="mx-auto max-w-[1040px] grid grid-cols-3 gap-4 sm:gap-6 md:gap-8 items-center mb-12 md:mb-16">
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24, rotate: -3 }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 1, y: [0, -8, 0], rotate: -2 }
                }
                transition={{
                  opacity: { duration: 0.9, ease: EASE_REVEAL, delay: 0.05 },
                  rotate: { duration: 0.9, ease: EASE_REVEAL, delay: 0.05 },
                  y: { duration: 6.2, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="translate-y-4 sm:translate-y-6"
              >
                <PlaceholderPhoto
                  src="/photos/dosa-stone.jpg"
                  alt="Illustrative crisp South Indian dosa served with chutneys"
                  ratio="4 / 5"
                  className="w-full rounded-[16px] md:rounded-[20px] shadow-2xl border border-[#f3ece024]"
                />
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 1, y: [0, -10, 0] }
                }
                transition={{
                  opacity: { duration: 0.9, ease: EASE_REVEAL, delay: 0.14 },
                  y: { duration: 5.8, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="-translate-y-2 sm:-translate-y-4"
              >
                <PlaceholderPhoto
                  src="/photos/kitchen.jpg"
                  alt="Illustrative kitchen pass tempering spices and curry leaves"
                  ratio="4 / 5"
                  className="w-full rounded-[16px] md:rounded-[20px] shadow-2xl border border-[#f3ece024]"
                />
              </motion.div>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24, rotate: 3 }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { opacity: 1, y: [0, 10, 0], rotate: 2 }
                }
                transition={{
                  opacity: { duration: 0.9, ease: EASE_REVEAL, delay: 0.22 },
                  rotate: { duration: 0.9, ease: EASE_REVEAL, delay: 0.22 },
                  y: { duration: 6.4, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="translate-y-5 sm:translate-y-8"
              >
                <PlaceholderPhoto
                  src="/photos/sadya-brass.jpg"
                  alt="Illustrative traditional banana-leaf vegetarian meal spread"
                  ratio="4 / 5"
                  className="w-full rounded-[16px] md:rounded-[20px] shadow-2xl border border-[#f3ece024]"
                />
              </motion.div>
            </div>

            <p className="text-center text-[11px] uppercase tracking-[0.6px] text-[#f3ece080] mb-8">
              Illustrative demo photography (awaiting owner photos)
            </p>

            {/* Centered [ About ] + huge "Our story" H1 + subtitle */}
            <div className="mx-auto max-w-[960px] text-center flex flex-col items-center">
              <p className="text-[12px] font-medium tracking-[0.04em] text-[#f3ece0cc] mb-4">
                [ About ]
              </p>
              <h1 className="text-[56px] sm:text-[96px] md:text-[132px] lg:text-[156px] font-medium leading-[0.86] tracking-[-0.055em] text-[#f3ece0]">
                Our story
              </h1>
              <p className="mt-7 text-[18px] sm:text-[21px] md:text-[24px] leading-[1.4] tracking-[-0.02em] text-[#f3ece0e6] max-w-[680px]">
                Andhra meals, Godavari and coastal flavours, South Indian
                tiffins, biryanis and Chinese — cooked for relaxed family dining
                at Mylurai Centre, Gollapudi.
              </p>
              <p className="mt-4 text-[11px] uppercase tracking-[0.7px] text-[#f3ece099]">
                {RESTAURANT_INFO.address.full}
              </p>
            </div>
          </div>
        </section>

        {/* 2) Dark #15100e interactive regional chapters */}
        <section className="relative bg-[#15100e] text-[#f3ece0] py-[72px] md:py-[112px] overflow-hidden">
          {/* Subtle decorative river & palm SVG line art */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 720"
            fill="none"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-[0.08]"
          >
            <path
              d="M-40 120 C 240 180, 320 40, 620 140 C 900 230, 980 90, 1260 160"
              stroke="#f3ece0"
              strokeWidth="1.5"
            />
            <path
              d="M-40 360 C 280 280, 420 460, 740 340 C 960 260, 1060 400, 1260 330"
              stroke="#c2603a"
              strokeWidth="1.5"
            />
            <path
              d="M-40 580 C 260 640, 480 480, 780 570 C 980 630, 1100 520, 1260 580"
              stroke="#f3ece0"
              strokeWidth="1.2"
            />
            <path
              d="M1040 560 C 1030 430, 1045 320, 1075 210 M1075 210 C 1020 190, 975 215, 950 250 M1075 210 C 1035 160, 995 145, 955 155 M1075 210 C 1110 155, 1155 155, 1190 185 M1075 210 C 1130 205, 1165 235, 1185 275"
              stroke="#f3ece0"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative z-10">
            <div className="mx-auto max-w-[1400px] px-[16px] md:px-[20px] mb-10 md:mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.7px] text-[#f3ece099] mb-3">
                  Five chapters
                </p>
                <Reveal
                  as="h2"
                  variant="word-split"
                  text="From Andhra spice to Gollapudi."
                  className="text-[36px] md:text-[54px] font-medium leading-[0.98] tracking-[-0.045em] text-[#f3ece0]"
                />
              </div>

              <p className="text-[14px] md:text-[15px] text-[#f3ece099] max-w-[360px]">
                Select or hover a chapter to explore the flavours and dishes
                that shape Varnam Kitchen &amp; Family Restaurant.
              </p>
            </div>

            {/* 5 full-width interactive chapter rows */}
            <div
              role="list"
              aria-label="Five chapters of Varnam Kitchen"
              className="border-t border-[#f3ece01f]"
            >
              {STORY_CHAPTERS.map((chapter) => {
                const isActive = activeChapter === chapter.id;

                return (
                  <div
                    key={chapter.id}
                    id={`chapter-${chapter.id}`}
                    role="listitem"
                    className={`border-b border-[#f3ece01f] transition-colors duration-300 ${
                      isActive ? 'bg-[#931810]' : 'hover:bg-[#931810]'
                    }`}
                  >
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onMouseEnter={() => setActiveChapter(chapter.id)}
                      onFocus={() => setActiveChapter(chapter.id)}
                      onClick={() => setActiveChapter(chapter.id)}
                      className="w-full text-left px-[16px] md:px-[20px] py-5 md:py-7 focus-visible:outline-2 focus-visible:outline-[#f3ece0]"
                    >
                      <div className="mx-auto max-w-[1400px] grid grid-cols-1 md:grid-cols-12 items-baseline gap-2 md:gap-6">
                        <div className="md:col-span-5 flex items-baseline gap-4 min-w-0">
                          <span
                            className={`text-[13px] font-semibold tabular-nums transition-colors duration-300 ${
                              isActive ? 'text-[#f3ece0]' : 'text-[#c2603a]'
                            }`}
                          >
                            {chapter.index}
                          </span>
                          <span
                            className={`text-[26px] sm:text-[34px] md:text-[42px] font-medium tracking-[-0.035em] transition-colors duration-300 ${
                              isActive ? 'text-[#e4a487]' : 'text-[#f3ece0]'
                            }`}
                          >
                            {chapter.title}
                          </span>
                        </div>

                        <div className="md:col-span-3 text-[13px] uppercase tracking-[0.6px] text-[#f3ece0b3]">
                          {chapter.region}
                        </div>

                        <p className="md:col-span-4 text-[14px] md:text-[15px] leading-[1.55] text-[#f3ece0d9]">
                          {chapter.body}
                        </p>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Active chapter photo & detail showcase */}
            <div className="mx-auto max-w-[1400px] px-[16px] md:px-[20px] mt-10 md:mt-14">
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedChapter.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18, scale: 0.99 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12, scale: 0.99 }}
                  transition={{ duration: 0.42, ease: EASE_REVEAL }}
                  className="bg-[#1e1714] border border-[#f3ece01f] rounded-[24px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center"
                >
                  <div className="lg:col-span-6 p-6 md:p-10 flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <span className="text-[12px] font-semibold tracking-[0.06em] text-[#c2603a] tabular-nums">
                        {selectedChapter.index}
                      </span>
                      <span className="text-[12px] uppercase tracking-[0.7px] text-[#f3ece099]">
                        {selectedChapter.region}
                      </span>
                    </div>
                    <h3 className="text-[30px] md:text-[40px] font-medium leading-[1] tracking-[-0.04em] text-[#f3ece0]">
                      {selectedChapter.title}
                    </h3>
                    <p className="text-[16px] md:text-[18px] leading-[1.6] text-[#f3ece0cc] max-w-[540px]">
                      {selectedChapter.body}
                    </p>
                  </div>

                  <div className="lg:col-span-6 relative">
                    <PlaceholderPhoto
                      alt={selectedPhoto.alt}
                      label={`${selectedChapter.index} — ${selectedChapter.title} (${selectedChapter.region})`}
                      ratio="16 / 10"
                      tone="dark"
                      className="w-full h-full min-h-[280px]"
                    />
                    <span className="absolute right-3 bottom-3 rounded-full bg-[#15100ecc] px-3 py-1 text-[11px] text-[#f3ece0cc]">
                      Illustrative demo photo
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* 3) #fbf8f3 "What we cook, in numbers." */}
        <section className="bg-[#fbf8f3] text-[#1b1512] px-[16px] md:px-[20px] py-[72px] md:py-[112px]">
          <div className="mx-auto max-w-[1400px]">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
              <div>
                <p className="text-[11px] uppercase tracking-[0.7px] text-[#6c6157] mb-3">
                  By the numbers
                </p>
                <Reveal
                  as="h2"
                  variant="word-split"
                  text="What we cook, in numbers."
                  className="text-[36px] md:text-[54px] font-medium leading-[0.98] tracking-[-0.045em] text-[#1b1512]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[#1b151220] pt-10">
              {STORY_STATS.map((stat, idx) => (
                <Reveal key={stat.label} delay={idx * 0.08} className="flex flex-col gap-3">
                  <div className="text-[64px] md:text-[84px] font-medium leading-[0.9] tracking-[-0.05em] text-[#a81c12]">
                    <AnimatedNumber value={stat.value} />
                  </div>
                  <h3 className="text-[22px] font-medium tracking-[-0.025em] text-[#1b1512]">
                    {stat.label}
                  </h3>
                  <p className="text-[15px] md:text-[16px] leading-[1.6] text-[#6c6157]">
                    {stat.detail}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4) #f5f0e8 "The kitchen and the room." */}
        <section className="bg-[#f5f0e8] text-[#1b1512] px-[16px] md:px-[20px] py-[72px] md:py-[112px]">
          <div className="mx-auto max-w-[1400px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
              <div className="lg:col-span-5">
                <p className="text-[11px] uppercase tracking-[0.7px] text-[#6c6157] mb-3">
                  Gollapudi, Vijayawada
                </p>
                <Reveal
                  as="h2"
                  variant="word-split"
                  text="The kitchen and the room."
                  className="text-[36px] md:text-[54px] font-medium leading-[0.98] tracking-[-0.045em] text-[#1b1512]"
                />
              </div>
              <div className="lg:col-span-7">
                <p className="text-[17px] md:text-[18px] leading-[1.6] text-[#6c6157] max-w-[620px]">
                  A welcoming family dining room at Mylurai Centre, Y-Junction —
                  where crisp dosas leave the tawa, dum biryanis arrive steaming,
                  and Andhra meals bring everyone to the table.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Reveal className="flex flex-col gap-2">
                <PlaceholderPhoto
                  alt={kitchenPhoto.alt}
                  label="The kitchen pass"
                  ratio={kitchenPhoto.aspectRatio}
                  tone="warm"
                  className="w-full rounded-[20px]"
                />
                <p className="text-[11px] text-[#6c6157] px-1">
                  Illustrative demo photography (awaiting owner photos)
                </p>
              </Reveal>
              <Reveal delay={0.08} className="flex flex-col gap-2">
                <PlaceholderPhoto
                  alt={roomPhoto.alt}
                  label="The family dining room"
                  ratio={roomPhoto.aspectRatio}
                  tone="dark"
                  className="w-full rounded-[20px]"
                />
                <p className="text-[11px] text-[#6c6157] px-1">
                  Illustrative demo photography (awaiting owner photos)
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 5) #ffffff "Say it peh-ree-yaar." closing section */}
        <section className="bg-[#ffffff] text-[#1b1512] px-[16px] md:px-[20px] py-[72px] md:py-[112px]">
          <div className="mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-[11px] uppercase tracking-[0.7px] text-[#6c6157] mb-3">
                Pronunciation
              </p>
              <Reveal
                as="h2"
                variant="word-split"
                text={`Say it ${RESTAURANT_INFO.pronunciation}.`}
                className="text-[40px] sm:text-[54px] md:text-[72px] font-medium leading-[0.95] tracking-[-0.05em] text-[#1b1512]"
              />
            </div>

            <div className="lg:col-span-5 flex flex-col items-start gap-6">
              <p className="text-[17px] leading-[1.6] text-[#6c6157]">
                Varnam Kitchen &amp; Family Restaurant — serving Andhra meals,
                South Indian tiffins, biryanis and Chinese at Mylurai Centre,
                Gollapudi, Vijayawada.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1b1512] text-[#f3ece0] hover:bg-[#332924] transition-colors h-[48px] px-6 text-[15px] font-medium focus-visible:outline-2 focus-visible:outline-[#c2603a]"
                >
                  <span>See the menu</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/visit#book"
                  className="inline-flex items-center justify-center rounded-full border border-[#1b1512] text-[#1b1512] hover:bg-[#f5f0e8] transition-colors h-[48px] px-6 text-[15px] font-medium focus-visible:outline-2 focus-visible:outline-[#c2603a]"
                >
                  Book a table
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PeriyarFooter
        timeStr={london.timeShort}
        isOpen={london.isOpen}
        statusText={london.statusDetail}
        progressPct={london.progressPercent}
      />
    </div>
  );
}
