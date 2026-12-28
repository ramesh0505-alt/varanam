import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Minus,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { PeriyarHeader } from '../components/PeriyarHeader';
import { PeriyarFooter } from '../components/PeriyarFooter';
import { PlaceholderPhoto } from '../components/PlaceholderPhoto';
import { Reveal } from '../components/Reveal';
import { useLondonTime } from '../hooks/useLondonTime';
import { useTableOrder } from '../hooks/useTableOrder';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  SUNDAY_SADYA,
  type MenuCategoryId,
  type MenuItem,
} from '../data/periyar';

type FilterType = 'all' | 'veg' | 'popular' | 'hot';

const FILTERS: { id: FilterType; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'veg', label: 'Veg' },
  { id: 'popular', label: 'Popular' },
  { id: 'hot', label: 'Hot' },
];

const FEATURED_DISH_PHOTOS: Record<string, { src: string; alt: string }> = {
  'ghee-karam-dosa': {
    src: '/photos/dosa-stone.jpg',
    alt: 'Illustrative crisp South Indian dosa served with chutneys',
  },
  'kodi-vepudu': {
    src: '/photos/kitchen.jpg',
    alt: 'Illustrative kitchen pass tempering spices and curry leaves',
  },
  'andhra-chicken-biryani': {
    src: '/photos/biryani-wood.jpg',
    alt: 'Illustrative spiced biryani served in a traditional pot',
  },
  'andhra-fish-curry': {
    src: '/photos/meen-curry-oak.jpg',
    alt: 'Illustrative coastal fish curry simmered with tamarind and spices',
  },
  'veg-thali': {
    src: '/photos/sadya-brass.jpg',
    alt: 'Illustrative traditional banana-leaf vegetarian meal spread',
  },
  'double-ka-meetha': {
    src: '/photos/full-table.jpg',
    alt: 'Illustrative South Indian family spread with curries and breads',
  },
};

function formatDishPrice(dish: MenuItem): string {
  if (dish.pricePending || dish.price <= 0) {
    return dish.priceLabel ?? 'Price pending';
  }
  return `₹${dish.price}`;
}

function SpiceDots({ item }: { item: MenuItem }) {
  const level = item.hot ? 3 : item.popular ? 2 : 1;
  const label = item.hot ? 'Hot spice' : item.popular ? 'Medium spice' : 'Gentle spice';

  return (
    <span
      className="inline-flex items-center gap-1"
      aria-label={label}
      title={label}
    >
      {[1, 2, 3].map((dot) => (
        <span
          key={dot}
          aria-hidden="true"
          className={`w-1.5 h-1.5 rounded-full ${
            dot <= level
              ? item.hot
                ? 'bg-[#931810]'
                : 'bg-[#c2603a]'
              : 'bg-[#1b151224]'
          }`}
        />
      ))}
    </span>
  );
}

function DishStepper({
  dish,
  qty,
  onAdd,
  onRemove,
}: {
  dish: MenuItem;
  qty: number;
  onAdd: () => void;
  onRemove: () => void;
}) {
  return (
    <div className="inline-flex items-center gap-1 rounded-full bg-[#f5f0e8] border border-[#1b151220] p-1 shrink-0">
      <button
        type="button"
        onClick={onRemove}
        disabled={qty === 0}
        aria-label={`Remove ${dish.name} from table list`}
        className="w-7 h-7 rounded-full inline-flex items-center justify-center text-[#1b1512] hover:bg-[#e7dfd2] disabled:opacity-30 disabled:pointer-events-none transition-colors focus-visible:outline-2 focus-visible:outline-[#c2603a]"
      >
        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
      <span
        aria-live="polite"
        className="w-5 text-center text-[13px] font-medium tabular-nums text-[#1b1512]"
      >
        {qty}
      </span>
      <button
        type="button"
        onClick={onAdd}
        aria-label={`Add ${dish.name} to table list`}
        className="w-7 h-7 rounded-full inline-flex items-center justify-center bg-[#1b1512] text-[#f3ece0] hover:bg-[#332924] transition-colors focus-visible:outline-2 focus-visible:outline-[#c2603a]"
      >
        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}

export function MenuPage() {
  const london = useLondonTime();
  const {
    items: orderItems,
    quantities,
    totalCount,
    totalPrice,
    hasPendingPrices,
    add,
    remove,
    clear,
    formatOrderText,
  } = useTableOrder();

  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>(
    MENU_CATEGORIES[0]?.id ?? 'small'
  );
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const normalizedQuery = search.trim().toLowerCase();

  const filteredByCategory = useMemo(() => {
    const matchesItem = (item: MenuItem) => {
      if (activeFilter === 'veg' && !item.veg) return false;
      if (activeFilter === 'popular' && !item.popular) return false;
      if (activeFilter === 'hot' && !item.hot) return false;

      if (normalizedQuery) {
        const haystack = `${item.name} ${item.description}`.toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }
      return true;
    };

    const grouped: Record<MenuCategoryId, MenuItem[]> = {
      small: [],
      backwaters: [],
      malabar: [],
      sadya: [],
      rice: [],
      sweet: [],
      drinks: [],
    };

    for (const item of MENU_ITEMS) {
      if (matchesItem(item)) {
        grouped[item.category].push(item);
      }
    }

    return grouped;
  }, [activeFilter, normalizedQuery]);

  const sadyaMatches = useMemo(() => {
    if (activeFilter === 'hot') return false;
    if (!normalizedQuery) return true;
    const haystack = [
      SUNDAY_SADYA.title,
      SUNDAY_SADYA.subtitle,
      SUNDAY_SADYA.description,
      ...SUNDAY_SADYA.highlights,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  }, [activeFilter, normalizedQuery]);

  const totalMatchingDishes = useMemo(() => {
    const regularCount = Object.values(filteredByCategory).reduce(
      (sum, arr) => sum + arr.length,
      0
    );
    return regularCount + (sadyaMatches ? 1 : 0);
  }, [filteredByCategory, sadyaMatches]);

  useEffect(() => {
    const sections = MENU_CATEGORIES.map((cat) =>
      document.getElementById(cat.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveCategory(entry.target.id as MenuCategoryId);
          }
        }
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [totalMatchingDishes]);

  useEffect(() => {
    if (totalCount === 0 && drawerOpen) {
      setDrawerOpen(false);
    }
  }, [totalCount, drawerOpen]);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const handleCopyList = async () => {
    const text = formatOrderText();
    if (!text) return;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
  };

  const resetFilters = () => {
    setSearch('');
    setActiveFilter('all');
  };

  return (
    <div className="min-h-screen bg-[#f5f0e8] text-[#1b1512]">
      <PeriyarHeader />

      <main className={totalCount > 0 ? 'pb-[112px]' : ''}>
        {/* 1) Hero (#f5f0e8) */}
        <section className="bg-[#f5f0e8] px-[16px] md:px-[20px] pt-[112px] md:pt-[144px] pb-[40px] md:pb-[56px]">
          <div className="mx-auto max-w-[1400px]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-7 min-w-0">
                <p className="text-[12px] font-medium tracking-[0.04em] text-[#6c6157] mb-3">
                  [ Demo menu · Gollapudi, Vijayawada ]
                </p>
                <h1 className="text-[56px] sm:text-[92px] md:text-[124px] lg:text-[148px] font-medium leading-[0.88] tracking-[-0.055em] text-[#1b1512]">
                  The menu
                </h1>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-5 min-w-0">
                <p className="text-[17px] md:text-[19px] leading-[1.5] text-[#1b1512cc] max-w-[460px]">
                  Andhra meals, South Indian tiffins, biryanis and Indo-Chinese
                  favourites for family dining. Tap + to build your table&apos;s
                  list as you go.
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-[#fbf8f3] border border-[#1b15121a] px-3.5 py-1.5 text-[12px] font-medium text-[#1b1512]">
                    Gollapudi, Vijayawada
                  </span>
                  <span className="inline-flex items-center rounded-full bg-[#fbf8f3] border border-[#1b15121a] px-3.5 py-1.5 text-[12px] font-medium text-[#1b1512]">
                    Andhra meals, tiffins &amp; biryanis
                  </span>
                  <span className="inline-flex items-center rounded-full bg-[#fbf8f3] border border-[#1b15121a] px-3.5 py-1.5 text-[12px] font-medium text-[#1b1512]">
                    Demo menu — prices pending owner confirmation
                  </span>
                </div>
              </div>
            </div>

            {/* 2) "Andhra family meals" dark #15100e rounded-[24px] banner card */}
            <Reveal delay={0.05} className="mt-10 md:mt-14">
              <div className="bg-[#15100e] text-[#f3ece0] rounded-[24px] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-6">
                  <PlaceholderPhoto
                    src="/photos/full-table.jpg"
                    alt="Illustrative South Indian family spread laid out across a dining table"
                    ratio="16 / 10"
                    className="w-full h-full min-h-[280px] lg:min-h-[380px]"
                  />
                </div>

                <div className="lg:col-span-6 p-6 md:p-10 flex flex-col justify-between gap-6">
                  <div className="flex flex-col gap-3">
                    <p className="text-[12px] font-medium tracking-[0.04em] text-[#c2603a]">
                      [ Family meals, Gollapudi ]
                    </p>
                    <h2 className="text-[32px] md:text-[44px] font-medium leading-[0.98] tracking-[-0.04em] text-[#f3ece0]">
                      {SUNDAY_SADYA.title}
                    </h2>
                    <p className="text-[15px] md:text-[17px] leading-[1.55] text-[#f3ece0cc] max-w-[560px]">
                      {SUNDAY_SADYA.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#f3ece01f]">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="text-[22px] md:text-[26px] font-medium tracking-[-0.03em] text-[#f3ece0]">
                        {SUNDAY_SADYA.priceLabel ?? `₹${SUNDAY_SADYA.pricePerHead}`}
                      </span>
                      <span className="text-[13px] text-[#f3ece099]">· {SUNDAY_SADYA.schedule}</span>
                    </div>

                    <a
                      href="#sadya"
                      className="inline-flex items-center justify-center rounded-full bg-[#f3ece0] text-[#1b1512] hover:bg-[#fbf8f3] transition-colors h-[42px] px-5 text-[14px] font-medium focus-visible:outline-2 focus-visible:outline-[#f3ece0]"
                    >
                      See family meals
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 3) 2-column menu layout */}
        <section className="bg-[#f5f0e8] px-[16px] md:px-[20px] pb-[72px] md:pb-[96px]">
          <div className="mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-[260px_minmax(0,1fr)] gap-8 lg:gap-10 items-start">
            {/* Left sticky dark sidebar */}
            <aside
              aria-label="Menu navigation and filters"
              className="bg-[#15100e] text-[#f3ece0] rounded-[20px] p-5 lg:sticky lg:top-[88px] flex flex-col gap-5 min-w-0"
            >
              {/* Dark Search dishes input */}
              <div className="relative">
                <label htmlFor="menu-search" className="sr-only">
                  Search dishes
                </label>
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#f3ece080]"
                  aria-hidden="true"
                />
                <input
                  id="menu-search"
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search dishes"
                  className="w-full h-[40px] rounded-full bg-[#ffffff0f] border border-[#f3ece01f] pl-9 pr-9 text-[14px] text-[#f3ece0] placeholder:text-[#f3ece066] focus:outline-none focus:border-[#c2603a]"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    aria-label="Clear search"
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full inline-flex items-center justify-center text-[#f3ece080] hover:bg-[#ffffff1a] hover:text-[#f3ece0]"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>

              {/* 7 Category links */}
              <nav aria-label="Menu categories" className="flex flex-col gap-0.5">
                {MENU_CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <a
                      key={cat.id}
                      href={`#${cat.id}`}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`flex items-center justify-between gap-2 rounded-[10px] px-2.5 py-2 text-[14px] transition-colors focus-visible:outline-2 focus-visible:outline-[#c2603a] ${
                        isActive
                          ? 'bg-[#ffffff0f] text-[#f3ece0] font-medium'
                          : 'text-[#f3ece099] hover:text-[#f3ece0] hover:bg-[#ffffff08]'
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span
                          aria-hidden="true"
                          className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors ${
                            isActive ? 'bg-[#c2603a]' : 'bg-transparent'
                          }`}
                        />
                        <span className="truncate">{cat.label}</span>
                      </span>
                      <span className="text-[11px] tabular-nums text-[#f3ece066] shrink-0">
                        {String(cat.count).padStart(2, '0')}
                      </span>
                    </a>
                  );
                })}
              </nav>

              {/* Filter pills inside dark sidebar */}
              <div className="pt-4 border-t border-[#f3ece01a]">
                <p className="text-[11px] uppercase tracking-[0.7px] text-[#f3ece066] mb-2.5">
                  Filter
                </p>
                <div
                  role="group"
                  aria-label="Filter dishes"
                  className="flex flex-wrap gap-1.5"
                >
                  {FILTERS.map((filter) => {
                    const isSelected = activeFilter === filter.id;
                    return (
                      <button
                        key={filter.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setActiveFilter(filter.id)}
                        className={`h-[32px] px-3 rounded-full text-[12px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#c2603a] ${
                          isSelected
                            ? 'bg-[#c2603a] text-[#f3ece0]'
                            : 'bg-[#ffffff0f] text-[#f3ece0b3] hover:bg-[#ffffff1c] hover:text-[#f3ece0]'
                        }`}
                      >
                        {filter.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sample menu disclaimer note */}
              <p className="pt-4 border-t border-[#f3ece01a] text-[12px] leading-[1.5] text-[#f3ece073]">
                Demo menu — prices pending owner confirmation. Dishes,
                availability and INR pricing will be updated once confirmed by
                Varnam Kitchen, Gollapudi.
              </p>
            </aside>

            {/* Right dish list */}
            <div className="min-w-0 flex flex-col gap-10">
              {totalMatchingDishes === 0 ? (
                <div className="bg-[#fbf8f3] rounded-[20px] px-6 py-16 text-center flex flex-col items-center gap-4">
                  <p className="text-[24px] md:text-[30px] font-medium tracking-[-0.03em] text-[#1b1512]">
                    Nothing on the menu matches that.
                  </p>
                  <p className="text-[15px] text-[#6c6157] max-w-[400px]">
                    Try a different ingredient, dish name or clear your current filters.
                  </p>
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="mt-1 inline-flex items-center justify-center rounded-full bg-[#1b1512] text-[#f3ece0] hover:bg-[#332924] transition-colors h-[42px] px-5 text-[14px] font-medium focus-visible:outline-2 focus-visible:outline-[#c2603a]"
                  >
                    show everything
                  </button>
                </div>
              ) : (
                MENU_CATEGORIES.map((category) => {
                  if (category.id === 'sadya') {
                    if (!sadyaMatches) return null;

                    return (
                      <section
                        key={category.id}
                        id="sadya"
                        className="scroll-mt-[96px] bg-[#15100e] text-[#f3ece0] rounded-[24px] p-6 md:p-9"
                      >
                        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
                          <div className="xl:col-span-5 flex flex-col gap-3">
                            <span className="text-[11px] uppercase tracking-[0.7px] text-[#c2603a] font-semibold">
                              {SUNDAY_SADYA.schedule}
                            </span>
                            <Reveal
                              as="h2"
                              variant="word-split"
                              text={SUNDAY_SADYA.title}
                              className="text-[34px] md:text-[46px] font-medium leading-[0.95] tracking-[-0.045em] text-[#f3ece0]"
                            />
                            <p className="text-[18px] font-medium tracking-[-0.02em] text-[#f3ece0cc]">
                              {SUNDAY_SADYA.subtitle}
                            </p>
                            <div className="mt-1 inline-flex items-baseline gap-2">
                              <span className="text-[26px] md:text-[30px] font-medium tracking-[-0.04em] text-[#f3ece0]">
                                {SUNDAY_SADYA.priceLabel ?? `₹${SUNDAY_SADYA.pricePerHead}`}
                              </span>
                            </div>
                          </div>

                          <div className="xl:col-span-7 flex flex-col gap-5">
                            <p className="text-[15px] md:text-[16px] leading-[1.6] text-[#f3ece0cc]">
                              {SUNDAY_SADYA.description}
                            </p>

                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 border-t border-[#f3ece024] pt-5">
                              {SUNDAY_SADYA.highlights.map((highlight) => (
                                <li
                                  key={highlight}
                                  className="flex items-center gap-2.5 text-[14px] text-[#f3ece0]"
                                >
                                  <span
                                    aria-hidden="true"
                                    className="w-1.5 h-1.5 rounded-full bg-[#c2603a] shrink-0"
                                  />
                                  <span>{highlight}</span>
                                </li>
                              ))}
                            </ul>

                            <p className="text-[13px] leading-[1.55] text-[#f3ece099]">
                              {SUNDAY_SADYA.note}
                            </p>

                            <div>
                              <Link
                                to="/visit#book"
                                className="inline-flex items-center justify-center rounded-full bg-[#f3ece0] text-[#1b1512] hover:bg-[#fbf8f3] transition-colors h-[42px] px-5 text-[14px] font-medium focus-visible:outline-2 focus-visible:outline-[#f3ece0]"
                              >
                                Plan your visit
                              </Link>
                            </div>
                          </div>
                        </div>
                      </section>
                    );
                  }

                  const items = filteredByCategory[category.id];
                  if (items.length === 0) return null;

                  const featuredItems = items.filter((d) => Boolean(FEATURED_DISH_PHOTOS[d.id]));
                  const standardItems = items.filter((d) => !FEATURED_DISH_PHOTOS[d.id]);

                  return (
                    <section
                      key={category.id}
                      id={category.id}
                      className="scroll-mt-[96px] flex flex-col gap-5"
                    >
                      <div className="flex items-baseline justify-between gap-4 border-b border-[#1b15121a] pb-3">
                        <h2 className="text-[28px] md:text-[34px] font-medium leading-[1.05] tracking-[-0.035em] text-[#1b1512]">
                          {category.label}
                        </h2>
                        <span className="text-[12px] uppercase tracking-[0.7px] text-[#6c6157] tabular-nums">
                          {String(items.length).padStart(2, '0')} dishes
                        </span>
                      </div>

                      {/* Featured horizontal photo cards */}
                      {featuredItems.length > 0 && (
                        <div className="flex flex-col gap-4">
                          {featuredItems.map((dish) => {
                            const qty = quantities[dish.id] ?? 0;
                            const photo = FEATURED_DISH_PHOTOS[dish.id];

                            return (
                              <article
                                key={dish.id}
                                className="bg-[#fbf8f3] rounded-[20px] overflow-hidden border border-[#1b151212] grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] items-stretch"
                              >
                                <PlaceholderPhoto
                                  src={photo.src}
                                  alt={photo.alt}
                                  ratio="4 / 3"
                                  className="w-full h-full min-h-[176px]"
                                />

                                <div className="p-5 md:p-6 flex flex-col justify-between gap-4 min-w-0">
                                  <div className="min-w-0">
                                    <div className="flex items-start justify-between gap-3">
                                      <h3 className="text-[20px] md:text-[22px] font-medium tracking-[-0.025em] text-[#1b1512] [overflow-wrap:anywhere]">
                                        {dish.name}
                                      </h3>
                                      <span className="text-[15px] font-medium text-[#6c6157] shrink-0">
                                        {formatDishPrice(dish)}
                                      </span>
                                    </div>

                                    <p className="mt-2 text-[14px] md:text-[15px] leading-[1.55] text-[#6c6157]">
                                      {dish.description}
                                    </p>
                                  </div>

                                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#1b151212]">
                                    <div className="flex items-center gap-2.5 text-[12px] text-[#6c6157]">
                                      <span>{category.label}</span>
                                      <SpiceDots item={dish} />
                                      {dish.veg && (
                                        <span className="rounded-full bg-[#e7dfd2] px-2 py-0.5 text-[11px] font-medium text-[#1b1512]">
                                          Veg
                                        </span>
                                      )}
                                    </div>

                                    <DishStepper
                                      dish={dish}
                                      qty={qty}
                                      onAdd={() => add(dish.id)}
                                      onRemove={() => remove(dish.id)}
                                    />
                                  </div>
                                </div>
                              </article>
                            );
                          })}
                        </div>
                      )}

                      {/* Standard 2-column cream cards */}
                      {standardItems.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {standardItems.map((dish) => {
                            const qty = quantities[dish.id] ?? 0;

                            return (
                              <article
                                key={dish.id}
                                className="bg-[#fbf8f3] rounded-[20px] border border-[#1b151212] p-5 flex flex-col justify-between gap-4 min-w-0"
                              >
                                <div className="min-w-0">
                                  <div className="flex items-start justify-between gap-3">
                                    <h3 className="text-[18px] md:text-[20px] font-medium tracking-[-0.025em] text-[#1b1512] [overflow-wrap:anywhere]">
                                      {dish.name}
                                    </h3>
                                    <span className="text-[14px] font-medium text-[#6c6157] shrink-0">
                                      {formatDishPrice(dish)}
                                    </span>
                                  </div>

                                  <p className="mt-2 text-[14px] leading-[1.55] text-[#6c6157]">
                                    {dish.description}
                                  </p>
                                </div>

                                <div className="flex items-center justify-between gap-3 pt-3 border-t border-[#1b151212]">
                                  <div className="flex items-center gap-2">
                                    <SpiceDots item={dish} />
                                    {dish.veg && (
                                      <span className="rounded-full bg-[#e7dfd2] px-2 py-0.5 text-[11px] font-medium text-[#1b1512]">
                                        Veg
                                      </span>
                                    )}
                                  </div>

                                  <DishStepper
                                    dish={dish}
                                    qty={qty}
                                    onAdd={() => add(dish.id)}
                                    onRemove={() => remove(dish.id)}
                                  />
                                </div>
                              </article>
                            );
                          })}
                        </div>
                      )}
                    </section>
                  );
                })
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Floating bottom-center Table Pill + Toggle Drawer */}
      <AnimatePresence>
        {totalCount > 0 && (
          <motion.aside
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Table order summary"
            className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100vw-24px)] max-w-[460px] flex flex-col items-center gap-2.5"
          >
            <AnimatePresence>
              {drawerOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 12, scale: 0.97 }}
                  transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full bg-[#15100e] text-[#f3ece0] border border-[#f5ebe133] rounded-[20px] p-4 shadow-2xl"
                >
              <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#f3ece01f]">
                <p className="text-[12px] uppercase tracking-[0.7px] text-[#f3ece099]">
                  Your table ({totalCount} {totalCount === 1 ? 'dish' : 'dishes'})
                </p>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close table list"
                  className="w-7 h-7 rounded-full inline-flex items-center justify-center text-[#f3ece099] hover:bg-[#ffffff14] hover:text-[#f3ece0]"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <ul className="max-h-[240px] overflow-y-auto divide-y divide-[#f3ece014] my-1">
                {orderItems.map(({ item, quantity, subtotal }) => (
                  <li
                    key={item.id}
                    className="py-2.5 flex items-center justify-between gap-3 text-[14px]"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-[#f3ece0] truncate">{item.name}</p>
                      <p className="text-[12px] text-[#f3ece080] tabular-nums">
                        {subtotal === null ? 'Price pending' : `₹${subtotal}`}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-1 rounded-full bg-[#ffffff0f] p-0.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => remove(item.id)}
                        aria-label={`Remove ${item.name} from table list`}
                        className="w-6 h-6 rounded-full inline-flex items-center justify-center text-[#f3ece0] hover:bg-[#ffffff1a]"
                      >
                        <Minus className="w-3 h-3" aria-hidden="true" />
                      </button>
                      <span className="w-5 text-center text-[12px] font-medium tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => add(item.id)}
                        aria-label={`Add ${item.name} to table list`}
                        className="w-6 h-6 rounded-full inline-flex items-center justify-center bg-[#f3ece0] text-[#1b1512] hover:bg-[#fbf8f3]"
                      >
                        <Plus className="w-3 h-3" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
                </motion.div>
              )}
            </AnimatePresence>

          <div className="bg-[#15100e] text-[#f3ece0] border border-[#f5ebe133] rounded-full px-3 py-2 shadow-2xl flex items-center justify-between gap-3 w-full">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="inline-flex items-center justify-center min-w-[26px] h-[26px] px-1.5 rounded-full bg-[#931810] text-[#f3ece0] text-[12px] font-semibold tabular-nums shrink-0">
                {totalCount}
              </span>
              <span className="text-[14px] font-medium truncate">Your table</span>
              <span className="text-[13px] font-medium text-[#f3ece0b3] tabular-nums shrink-0">
                {hasPendingPrices
                  ? totalPrice > 0
                    ? `₹${totalPrice}+`
                    : 'Prices pending'
                  : `₹${totalPrice}`}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                aria-expanded={drawerOpen}
                onClick={() => setDrawerOpen((prev) => !prev)}
                className="inline-flex items-center gap-1 rounded-full bg-[#ffffff14] hover:bg-[#ffffff24] text-[#f3ece0] transition-colors h-[32px] px-3 text-[12px] font-medium focus-visible:outline-2 focus-visible:outline-[#f3ece0]"
              >
                <span>View</span>
                {drawerOpen ? (
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={handleCopyList}
                className="inline-flex items-center gap-1 rounded-full bg-[#f3ece0] text-[#1b1512] hover:bg-[#fbf8f3] transition-colors h-[32px] px-3 text-[12px] font-medium focus-visible:outline-2 focus-visible:outline-[#f3ece0]"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#2d8a4e]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={clear}
                aria-label="Clear table list"
                className="inline-flex items-center gap-1 rounded-full border border-[#f5ebe133] text-[#f3ece0cc] hover:bg-[#ffffff14] hover:text-[#f3ece0] transition-colors h-[32px] px-3 text-[12px] font-medium focus-visible:outline-2 focus-visible:outline-[#f3ece0]"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Clear</span>
              </button>
            </div>
          </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <PeriyarFooter
        timeStr={london.timeShort}
        isOpen={london.isOpen}
        statusText={london.statusDetail}
        progressPct={london.progressPercent}
      />
    </div>
  );
}
