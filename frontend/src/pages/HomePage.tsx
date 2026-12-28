import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { PeriyarHeader } from '../components/PeriyarHeader';
import { PeriyarFooter } from '../components/PeriyarFooter';
import { PeriyarScript } from '../components/PeriyarWordmark';
import { PlaceholderPhoto } from '../components/PlaceholderPhoto';
import { Reveal } from '../components/Reveal';
import { AnimatedNumber } from '../components/AnimatedNumber';
import { useLondonTime } from '../hooks/useLondonTime';
import {
  HOW_TO_EAT_STEPS,
  MENU_ITEMS,
  PHOTO_BY_ID,
  RESTAURANT_INFO,
  STORY_STATS,
  WHATS_ON_CARDS,
} from '../data/periyar';
import { DIRECTORY_RATINGS, GOOGLE_REVIEWS_STATUS } from '../data/reviews';

const EASE_REVEAL = [0.16, 1, 0.3, 1] as const;

export function HomePage() {
  const london = useLondonTime();
  const prefersReducedMotion = useReducedMotion();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / maxScroll)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  const heroPhoto = PHOTO_BY_ID['hero-room'];
  const aboutTablePhoto = PHOTO_BY_ID['about-table'];
  const aboutKitchenPhoto = PHOTO_BY_ID['about-kitchen'];

  return (
    <div className="min-h-screen bg-[#f5f0e8] text-[#1b1512]">
      {/* Top 2px terracotta scroll progress bar */}
      <div
        aria-hidden="true"
        className="prog fixed top-0 left-0 right-0 z-[60] h-[2px] bg-[#c2603a] origin-left pointer-events-none"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      <PeriyarHeader />

      <main>
        {/* 1) Hero (section.hx, bg #15100e, min-h-[100dvh]) */}
        <section className="hx relative min-h-[100dvh] bg-[#15100e] text-[#f3ece0] overflow-hidden flex flex-col">
          <img
            src="/photos/dining-room.jpg"
            alt={heroPhoto.alt}
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="anim-shade absolute inset-0 bg-gradient-to-b from-[#15100e99] via-[#15100e4d] to-[#15100ef2] pointer-events-none"
          />

          <div className="hxi relative z-10 flex-1 w-full max-w-[1400px] mx-auto px-[16px] md:px-[20px] pt-[104px] md:pt-[118px] pb-[20px] md:pb-[28px] flex flex-col justify-between gap-12">
            {/* Top-left intro */}
            <div className="anim-upin max-w-[340px] flex flex-col items-start gap-4">
              <p className="text-[16px] md:text-[18px] leading-[1.45] text-[#f3ece0e6]">
                Mylurai Centre, Y-Junction, Gollapudi, Vijayawada.
              </p>
              <Link
                to="/menu"
                className="ul text-[15px] font-medium text-[#f3ece0] hover:text-[#fbf8f3] focus-visible:outline-2 focus-visible:outline-[#f3ece0] rounded"
              >
                <span>See the menu</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Bottom row + Hero H1 Script */}
            <div className="flex flex-col gap-6 md:gap-8">
              <div className="anim-upin-delayed grid grid-cols-1 md:grid-cols-[auto_1fr_minmax(250px,310px)] items-end gap-5 md:gap-8">
                <p className="text-[11px] uppercase tracking-[0.7px] text-[#f3ece0b3]">
                  {RESTAURANT_INFO.since}
                </p>

                <p className="text-[18px] md:text-[22px] leading-[1.3] tracking-[-0.02em] text-[#f3ece0] max-w-[360px]">
                  {RESTAURANT_INFO.tagline}
                </p>

                {/* Live IST Clock Card (.live) */}
                <Link
                  to="/visit"
                  aria-label={`${london.statusLabel}: ${london.statusDetail}. ${london.timeShort} in Vijayawada. View opening hours.`}
                  className="live block rounded-[16px] px-[16px] pt-[14px] pb-[12px] bg-[#15100d61] backdrop-blur-md border border-[#f5ebe133] hover:bg-[#15100d8c] transition-colors focus-visible:outline-2 focus-visible:outline-[#f3ece0]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-[9px] min-w-0">
                      <span
                        aria-hidden="true"
                        className={`shrink-0 w-[9px] h-[9px] rounded-full ${
                          london.isOpen ? 'bg-[#4ade80]' : 'bg-[#a3988e]'
                        }`}
                      />
                      <span className="font-medium text-[14px] leading-[1.4] text-[#f3ece0] truncate">
                        {london.statusDetail}
                      </span>
                    </span>
                    <span className="text-[12px] font-light tracking-[-0.02em] text-[#f3ece0b3] shrink-0 tabular-nums">
                      {london.timeShort}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className="relative block w-full h-[8px] mt-[10px] rounded-full bg-[#f5ebe11f]"
                  >
                    <i
                      className="absolute top-0 h-[8px] rounded-full bg-[#f5ebe140]"
                      style={{ left: '50%', width: '38%' }}
                    />
                    <i
                      className="absolute -top-[5px] w-[2px] h-[18px] rounded-[2px] bg-[#f3ece0] transition-all duration-300"
                      style={{ left: `calc(${london.progressPercent}% - 1px)` }}
                    />
                  </span>

                  <span
                    aria-hidden="true"
                    className="flex items-center justify-between mt-[8px] text-[11px] leading-[1.4] text-[#f3ece099]"
                  >
                    <span>11am</span>
                    <span>5pm</span>
                    <span>10.30pm</span>
                  </span>
                </Link>
              </div>

              <h1 className="big m-0 w-full leading-none">
                <PeriyarScript animate className="w-full h-auto text-[#f3ece0]" />
              </h1>
            </div>
          </div>
        </section>

        {/* 2) About (section.ab.tex, bg #931810) */}
        <section className="ab tex text-[#f3ece0] px-[16px] md:px-[20px] py-[72px] md:py-[129.6px]">
          <div className="mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
            <div className="lg:col-span-4">
              <p className="text-[12px] tracking-[0.04em] text-[#f3ece0cc]">
                [ About ]
              </p>
            </div>

            <div className="lg:col-span-8 min-w-0 flex flex-col gap-12 md:gap-14">
              <Reveal
                as="p"
                className="text-[24px] sm:text-[32px] md:text-[36px] font-normal leading-[1.28] tracking-[-0.025em] text-[#f3ece0] max-w-[780px]"
              >
                Varnam Kitchen &amp; Family Restaurant brings Andhra meals,
                Godavari and coastal flavours, South Indian tiffins, biryanis
                and Indo-Chinese favourites together for relaxed family dining
                at Mylurai Centre, Gollapudi.
              </Reveal>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-[#f3ece033]">
                {STORY_STATS.map((stat, idx) => (
                  <Reveal key={stat.label} delay={0.05 + idx * 0.07}>
                    <div className="text-[40px] md:text-[48px] font-normal leading-none tracking-[-0.04em] text-[#f3ece0]">
                      <AnimatedNumber value={stat.value} />
                    </div>
                    <p className="mt-2 text-[14px] font-medium text-[#f3ece0]">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-[13px] leading-[1.5] text-[#f3ece0bf] max-w-[24ch]">
                      {stat.detail}
                    </p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3) How to eat here (section.how, bg #fbf8f3) */}
        <section className="how bg-[#fbf8f3] text-[#1b1512] px-[16px] md:px-[20px] py-[72px] md:py-[129.6px]">
          <div className="mx-auto max-w-[1400px]">
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-12 md:mb-16">
              <Reveal
                as="h2"
                variant="word-split"
                text="Order to share, and keep ordering."
                className="text-[36px] sm:text-[46px] md:text-[57.6px] font-normal leading-[1.02] tracking-[-0.045em] text-[#1b1512] max-w-[620px]"
              />
              <p className="text-[12px] tracking-[0.04em] text-[#6c6157] shrink-0">
                [ How to eat here ]
              </p>
            </div>

            <div className="hg grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#1b151218]">
              {HOW_TO_EAT_STEPS.slice(0, 2).map((item, idx) => (
                <Reveal
                  key={item.step}
                  delay={idx * 0.08}
                  className="min-w-0 min-h-[240px] p-7 md:p-9 border-r border-b border-[#1b151218] flex flex-col justify-between gap-8"
                >
                  <div>
                    <span className="text-[12px] font-medium tracking-[0.06em] text-[#6c6157]">
                      [ {item.step} ]
                    </span>
                    <h3 className="mt-4 text-[26px] md:text-[30px] font-normal tracking-[-0.03em] text-[#1b1512]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-[15px] leading-[1.6] text-[#6c6157]">
                    {item.description}
                  </p>
                </Reveal>
              ))}

              <div className="hidden md:block border-b border-transparent" aria-hidden="true" />
              <div className="hidden md:block border-r border-[#1b151218]" aria-hidden="true" />

              {HOW_TO_EAT_STEPS[2] && (
                <Reveal
                  delay={0.16}
                  className="min-w-0 min-h-[240px] p-7 md:p-9 border-r border-b border-[#1b151218] flex flex-col justify-between gap-8"
                >
                  <div>
                    <span className="text-[12px] font-medium tracking-[0.06em] text-[#6c6157]">
                      [ {HOW_TO_EAT_STEPS[2].step} ]
                    </span>
                    <h3 className="mt-4 text-[26px] md:text-[30px] font-normal tracking-[-0.03em] text-[#1b1512]">
                      {HOW_TO_EAT_STEPS[2].title}
                    </h3>
                  </div>
                  <p className="text-[15px] leading-[1.6] text-[#6c6157]">
                    {HOW_TO_EAT_STEPS[2].description}
                  </p>
                </Reveal>
              )}

              <Reveal delay={0.2} className="relative p-3 md:p-4 flex flex-col gap-2">
                <div className="relative w-full rounded-[16px] overflow-hidden flex-1">
                  <PlaceholderPhoto
                    alt={aboutKitchenPhoto.alt}
                    src="/photos/kitchen.jpg"
                    ratio="507 / 312"
                    className="w-full h-full rounded-[16px]"
                  />
                  <Link
                    to="/menu"
                    className="group/btn absolute left-4 bottom-4 z-10 inline-flex items-center gap-2 bg-[#f3ece0] text-[#1b1512] hover:bg-[#ffffff] hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-300 rounded-full h-[42px] px-4 text-[14px] font-medium shadow-md focus-visible:outline-2 focus-visible:outline-[#1b1512]"
                  >
                    <span className="rl">
                      <span>See the menu</span>
                      <span aria-hidden="true">See the menu</span>
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" aria-hidden="true" />
                  </Link>
                </div>
                <p className="text-[11px] text-[#6c6157] px-1">
                  Illustrative demo photo
                </p>
              </Reveal>
            </div>
          </div>
        </section>

        {/* 4) What is Varnam (section.wp2, bg #ffffff) */}
        <section className="wp2 bg-[#ffffff] text-[#1b1512] px-[16px] md:px-[20px] py-[72px] md:py-[129.6px]">
          <div className="mx-auto max-w-[1400px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Left Portrait + menu count stat */}
              <div className="lg:col-span-4 flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <div className="relative rounded-[20px] overflow-hidden">
                    <PlaceholderPhoto
                      alt={aboutKitchenPhoto.alt}
                      src="/photos/kitchen.jpg"
                      ratio="1450 / 1800"
                      className="w-full rounded-[20px]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#15100ecc] to-transparent"
                    />
                    <p className="absolute left-5 right-5 bottom-4 text-[14px] font-normal text-[#f3ece0]">
                      &ldquo;Ghee Karam Dosa, Andhra meals and biryanis cooked fresh.&rdquo;
                    </p>
                  </div>
                  <p className="text-[11px] text-[#6c6157] px-1">
                    Illustrative demo photography
                  </p>
                </div>

                <div className="flex items-baseline gap-2.5 pt-1">
                  <span className="text-[28px] font-normal leading-none tracking-[-0.04em] text-[#a81c12]">
                    <AnimatedNumber value={MENU_ITEMS.length} />
                  </span>
                  <span className="text-[13px] text-[#6c6157]">
                    dishes on the sample menu (prices pending)
                  </span>
                </div>
              </div>

              {/* Right Quote + Curry Photo + Story CTA + Live Menu Breakdown Card */}
              <div className="lg:col-span-8 min-w-0 flex flex-col gap-10">
                <Reveal
                  as="h2"
                  variant="word-split"
                  text="“Andhra and Godavari flavours, cooked fresh for family tables in Gollapudi.”"
                  className="text-[30px] sm:text-[40px] md:text-[51.8px] font-normal leading-[1.08] tracking-[-0.044em] text-[#1b1512]"
                />

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
                  <div className="md:col-span-5 flex flex-col gap-2">
                    <PlaceholderPhoto
                      alt={aboutTablePhoto.alt}
                      src="/photos/meen-curry-oak.jpg"
                      ratio="1450 / 1800"
                      className="w-full rounded-[20px]"
                    />
                    <p className="text-[11px] text-[#6c6157] px-1">
                      Illustrative demo photography
                    </p>
                  </div>

                  <div className="md:col-span-7 flex flex-col items-stretch gap-6">
                    <p className="text-[16px] md:text-[18px] leading-[1.55] text-[#1b1512]">
                      From crisp Ghee Karam Dosa and Butter Dosa to coastal
                      Andhra fish curry, gongura mutton, dum biryanis and
                      homestyle family thalis, Varnam Kitchen serves Vijayawada
                      tables at Mylurai Centre, Y-Junction.
                    </p>

                    <Link
                      to="/story"
                      className="pbtn group/pbtn inline-flex items-center justify-between gap-4 bg-[#15100e] text-[#f3ece0] hover:bg-[#2a211d] active:scale-[0.97] rounded-[14px] h-[54px] pl-[22px] pr-[6px] w-fit text-[15px] font-medium focus-visible:outline-2 focus-visible:outline-[#c2603a] focus-visible:outline-offset-2"
                    >
                      <span className="rl">
                        <span>Read our story</span>
                        <span aria-hidden="true">Read our story</span>
                      </span>
                      <i
                        aria-hidden="true"
                        className="inline-flex items-center justify-center w-[42px] h-[42px] rounded-[10px] bg-[#f3ece0] text-[#15100e] transition-transform duration-300 group-hover/pbtn:scale-95"
                      >
                        <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/pbtn:translate-x-0.5" />
                      </i>
                    </Link>

                    {/* ON THE MENU Card */}
                    {(() => {
                      const vegCount = MENU_ITEMS.filter((i) => i.veg).length;
                      const popularCount = MENU_ITEMS.filter((i) => i.popular).length;
                      const hotCount = MENU_ITEMS.filter((i) => i.hot).length;
                      return (
                        <div className="rounded-[20px] bg-[#a81c12] text-[#f3ece0] p-5 md:p-6">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] uppercase tracking-[0.06em]">
                            <span className="text-[#f3ece0cc]">ON THE MENU</span>
                            <div className="flex items-center gap-3 text-[#f3ece0e6] normal-case tracking-normal text-[12px]">
                              <span className="inline-flex items-center gap-1.5">
                                <i className="w-2 h-2 rounded-full bg-[#f3ece0]" aria-hidden="true" />
                                Veg
                              </span>
                              <span className="inline-flex items-center gap-1.5">
                                <i className="w-2 h-2 rounded-full bg-[#e4a487]" aria-hidden="true" />
                                Popular
                              </span>
                              <span className="inline-flex items-center gap-1.5">
                                <i className="w-2 h-2 rounded-full bg-[#15100e]" aria-hidden="true" />
                                Spice-forward
                              </span>
                            </div>
                          </div>

                          <div className="mt-3 flex items-baseline gap-2.5">
                            <span className="text-[44px] md:text-[52px] font-normal leading-none tracking-[-0.04em] text-[#f3ece0]">
                              <AnimatedNumber value={MENU_ITEMS.length} />
                            </span>
                            <span className="text-[15px] text-[#f3ece0cc]">dishes</span>
                          </div>

                          <div
                            className="mt-4 grid gap-2"
                            style={{
                              gridTemplateColumns: `${vegCount}fr ${popularCount}fr ${hotCount}fr`,
                            }}
                          >
                            <div className="h-[34px] rounded-[10px] bg-[#f3ece0] text-[#1b1512] px-3 flex items-center text-[13px] font-medium">
                              <AnimatedNumber value={vegCount} />
                            </div>
                            <div className="h-[34px] rounded-[10px] bg-[#e4a487] text-[#1b1512] px-3 flex items-center text-[13px] font-medium">
                              <AnimatedNumber value={popularCount} />
                            </div>
                            <div className="h-[34px] rounded-[10px] bg-[#15100e] text-[#f3ece0] px-3 flex items-center text-[13px] font-medium">
                              <AnimatedNumber value={hotCount} />
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </div>

                {/* Directory Ratings (Third-Party) */}
                <div className="rounded-[20px] bg-[#fbf8f3] border border-[#1b151218] p-5 md:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.06em] text-[#6c6157]">
                        Third-party listings · Not Google ratings
                      </p>
                      <h3 className="mt-1 text-[20px] md:text-[22px] font-medium tracking-[-0.025em] text-[#1b1512]">
                        Directory Ratings (Third-Party)
                      </h3>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {DIRECTORY_RATINGS.map((entry) => (
                      <div
                        key={entry.platform}
                        className="rounded-[14px] bg-[#ffffff] border border-[#1b151212] p-3.5 flex flex-col justify-between gap-1.5"
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <span className="text-[13px] font-medium text-[#1b1512]">
                            {entry.platform}
                          </span>
                          <span className="text-[14px] font-semibold text-[#a81c12] tabular-nums">
                            {entry.ratingLabel}
                          </span>
                        </div>
                        <p className="text-[12px] leading-[1.45] text-[#6c6157]">
                          {entry.summary}
                        </p>
                      </div>
                    ))}
                  </div>

                  <p className="mt-3.5 text-[12px] leading-[1.5] text-[#6c6157]">
                    {GOOGLE_REVIEWS_STATUS.reason}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5) What's on at Varnam (section.wo5, bg #f5f0e8) */}
        <section className="wo5 bg-[#f5f0e8] text-[#1b1512] px-[16px] md:px-[20px] pt-[72px] md:pt-[112px] pb-[48px] md:pb-[72px]">
          <div className="mx-auto max-w-[1400px]">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
              <Reveal
                as="h2"
                variant="word-split"
                text="What's on at Varnam, lunch to late."
                className="text-[36px] sm:text-[46px] md:text-[57.6px] font-medium leading-[0.98] tracking-[-0.045em] text-[#1b1512] max-w-[560px]"
              />

              <Link
                to="/visit#book"
                className="ul text-[16px] font-medium text-[#1b1512] shrink-0 w-fit focus-visible:outline-2 focus-visible:outline-[#c2603a] rounded"
              >
                <span>Plan your visit</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {/* 4 Staggered Terracotta Cards (.ocs) */}
            <div className="ocs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6 md:pb-[48px]">
              {WHATS_ON_CARDS.map((card, idx) => {
                const photo = PHOTO_BY_ID[card.photoId];
                const isOffset = idx === 1 || idx === 3;

                return (
                  <motion.div
                    key={card.index}
                    initial={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 0, y: 36, filter: 'blur(6px)' }
                    }
                    whileInView={
                      prefersReducedMotion
                        ? undefined
                        : { opacity: 1, y: 0, filter: 'blur(0px)' }
                    }
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.75,
                      ease: EASE_REVEAL,
                      delay: idx * 0.08,
                    }}
                    className={isOffset ? 'md:translate-y-[48px]' : ''}
                  >
                    <Link
                      to={card.href}
                      className="oc group block bg-[#c2603a] text-[#fbf3ea] rounded-[20px] p-[14px] hover:bg-[#b55530] transition-colors h-full flex flex-col justify-between gap-4 focus-visible:outline-2 focus-visible:outline-[#1b1512] focus-visible:outline-offset-2"
                    >
                      <div className="oci overflow-hidden rounded-[14px]">
                        <PlaceholderPhoto
                          alt={photo.alt}
                          label={`${card.index} ${card.title}`}
                          ratio={photo.aspectRatio}
                          tone="terracotta"
                          className="w-full transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      </div>

                      <div className="px-1 pb-2 flex flex-col gap-2">
                        <div className="flex items-center gap-2.5 text-[12px] tracking-[0.04em] uppercase">
                          <span className="inline-flex items-center justify-center w-[30px] h-[30px] rounded-full bg-[#fbf3ea] text-[#7a3218] font-semibold">
                            {card.index}
                          </span>
                          <span className="text-[#fbf3eacc] font-normal">
                            {({ '01': 'Daily · Morning & evening', '02': 'Daily · Lunch & dinner', '03': 'Daily · Family sharing', '04': 'Daily · Group seating' } as Record<string, string>)[card.index] ?? ''}
                          </span>
                        </div>

                        <h3 className="text-[28px] md:text-[31.7px] font-medium leading-[1.05] tracking-[-0.03em] text-[#fbf3ea] mt-2">
                          {card.title}
                        </h3>

                        <p className="text-[14px] md:text-[15px] leading-[1.55] text-[#fbf3ead9]">
                          {card.description}
                        </p>

                        <div className="ocf mt-4 pt-3.5 border-t border-[#fbf3eb40] flex items-center justify-between gap-2.5">
                          <b className="font-medium text-[18px] tracking-[-0.02em] text-[#fbf3ea]">
                            {card.priceLabel}
                          </b>
                          <i
                            aria-hidden="true"
                            className="oca inline-flex items-center justify-center w-[42px] h-[42px] rounded-full bg-[#fbf3ea] text-[#7a3218]"
                          >
                            <ArrowRight className="w-4 h-4" />
                          </i>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Walk-in & family dining strip (.obar) */}
            <div className="obar mt-10 md:mt-14 bg-[#ffffff] rounded-[20px] px-[20px] md:px-[28px] py-[18px] md:py-[22px] flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#1b151212]">
              <div className="flex items-center gap-3.5 min-w-0">
                <span
                  aria-hidden="true"
                  className="odot shrink-0 w-[10px] h-[10px]"
                />
                <p className="text-[16px] md:text-[18px] font-medium tracking-[-0.02em] text-[#1b1512]">
                  Walk-in tables and family dining in {RESTAURANT_INFO.address.city} — Andhra meals, crisp dosas, biryanis and Chinese.
                </p>
              </div>
              <Link
                to="/visit"
                className="text-[14px] font-medium text-[#a81c12] hover:underline shrink-0 w-fit focus-visible:outline-2 focus-visible:outline-[#c2603a] rounded"
              >
                Hours &amp; directions
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* 6) Come hungry CTA (.fcta) & 7) Crimson textured footer (.fbody.tex) */}
      <PeriyarFooter
        timeStr={london.timeShort}
        isOpen={london.isOpen}
        statusText={london.statusDetail}
        progressPct={london.progressPercent}
      />
    </div>
  );
}
