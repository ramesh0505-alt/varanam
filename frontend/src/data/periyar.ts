import { BUSINESS_INFO } from './business.ts';

export type MenuCategoryId =
  | 'small'
  | 'backwaters'
  | 'malabar'
  | 'sadya'
  | 'rice'
  | 'sweet'
  | 'drinks';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  count: number;
  subtitle?: string;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  price: number;
  pricePending?: boolean;
  priceLabel?: string;
  veg: boolean;
  popular: boolean;
  hot: boolean;
}

export interface SadyaFeastInfo {
  id: string;
  category: 'sadya';
  title: string;
  subtitle: string;
  pricePerHead: number;
  priceLabel?: string;
  dishCount: number;
  schedule: string;
  description: string;
  highlights: string[];
  note: string;
}

export interface HourRow {
  days: string;
  hours: string;
  note?: string;
}

export interface HowToEatStep {
  step: string;
  title: string;
  description: string;
}

export interface WhatsOnCard {
  index: string;
  title: string;
  priceLabel: string;
  description: string;
  href: string;
  photoId: string;
}

export interface StoryChapter {
  id: string;
  index: string;
  title: string;
  region: string;
  body: string;
  photoId: string;
}

export interface StoryStat {
  value: number;
  label: string;
  detail: string;
}

export interface PrivateDiningFormat {
  id: 'sadya' | 'feast' | 'whole-room';
  name: string;
  tagline: string;
  priceLabel: string;
  minGuests: number;
  maxGuests: number;
  description: string;
  includes: string[];
}

export interface PhotoMeta {
  id: string;
  usage: string;
  width: number;
  height: number;
  aspectRatio: string;
  alt: string;
  replica: 'placeholder';
}

export const RESTAURANT_INFO = {
  name: BUSINESS_INFO.name,
  pronunciation: 'var-nam',
  tagline: BUSINESS_INFO.tagline,
  since: 'Gollapudi, Vijayawada',
  address: {
    street: BUSINESS_INFO.address.street,
    city: `${BUSINESS_INFO.address.area}, ${BUSINESS_INFO.address.city}`,
    postcode: BUSINESS_INFO.address.postcode,
    full: BUSINESS_INFO.address.full,
    transit: 'At Gollapudi Y-Junction, Mylurai Centre.',
  },
  contact: {
    email: BUSINESS_INFO.emailDisplay,
    phone: BUSINESS_INFO.phoneDisplay,
  },
  legalNotice: BUSINESS_INFO.legalNotice,
} as const;

export const OPENING_HOURS: HourRow[] = [
  { days: 'Mon–Sun', hours: '11:00 AM – 10:30 PM', note: 'Unconfirmed' },
];

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'small', label: 'Tiffins & starters', count: 5 },
  { id: 'backwaters', label: 'Andhra curries & grills', count: 4 },
  { id: 'malabar', label: 'Biryanis & Chinese', count: 4 },
  { id: 'sadya', label: 'Andhra family meals', count: 12 },
  { id: 'rice', label: 'Rice & breads', count: 4 },
  { id: 'sweet', label: 'Sweets', count: 2 },
  { id: 'drinks', label: 'Beverages', count: 4 },
];

export const MENU_ITEMS: MenuItem[] = [
  // Tiffins & starters (5)
  {
    id: 'ghee-karam-dosa',
    category: 'small',
    name: 'Ghee karam dosa',
    description:
      'Crisp fermented rice and lentil crepe brushed with pure ghee and spicy Andhra karam podi, served with peanut and ginger chutneys.',
    price: 0,
    pricePending: true,
    priceLabel: 'Price pending',
    veg: true,
    popular: true,
    hot: true,
  },
  {
    id: 'butter-dosa',
    category: 'small',
    name: 'Butter dosa',
    description:
      'Golden tawa dosa finished with generous farm butter, served hot with sambar and fresh coconut chutney.',
    price: 0,
    pricePending: true,
    priceLabel: 'Price pending',
    veg: true,
    popular: true,
    hot: false,
  },
  {
    id: 'punugulu',
    category: 'small',
    name: 'Vijayawada punugulu',
    description:
      'Crisp bite-sized lentil fritters tempered with cumin, onion and green chilli, paired with spicy tomato chutney.',
    price: 0,
    pricePending: true,
    priceLabel: 'Price pending',
    veg: true,
    popular: false,
    hot: false,
  },
  {
    id: 'kodi-vepudu',
    category: 'small',
    name: 'Andhra kodi vepudu',
    description:
      'Boneless chicken pan-roasted with crushed black pepper, curry leaves, garlic and fiery Guntur chilli.',
    price: 0,
    pricePending: true,
    priceLabel: 'Price pending',
    veg: false,
    popular: true,
    hot: true,
  },
  {
    id: 'chilli-chicken',
    category: 'small',
    name: 'Chilli chicken',
    description:
      'Indo-Chinese wok-tossed crispy chicken with bell peppers, spring onions, garlic and soy.',
    price: 0,
    pricePending: true,
    priceLabel: 'Price pending',
    veg: false,
    popular: false,
    hot: true,
  },

  // Andhra curries & grills (4)
  {
    id: 'andhra-fish-curry',
    category: 'backwaters',
    name: 'Andhra fish curry',
    description:
      'Tangy tamarind and red-chilli coastal fish pulusu simmered with fenugreek, shallots and curry leaves.',
    price: 0,
    pricePending: true,
    priceLabel: 'Price pending',
    veg: false,
    popular: true,
    hot: true,
  },
  {
    id: 'natu-kodi-pulusu',
    category: 'backwaters',
    name: 'Natu kodi pulusu',
    description:
      'Homestyle country chicken stewed in roasted coriander, poppy seed and Andhra spice masala.',
    price: 0,
    pricePending: true,
    priceLabel: 'Price pending',
    veg: false,
    popular: true,
    hot: true,
  },
  {
    id: 'gongura-mutton',
    category: 'backwaters',
    name: 'Gongura mutton',
    description:
      'Slow-braised mutton cooked with tangy sorrel leaves, garlic and red chillies — a classic Andhra favourite.',
    price: 0,
    pricePending: true,
    priceLabel: 'Price pending',
    veg: false,
    popular: false,
    hot: true,
  },
  {
    id: 'gutti-vankaya',
    category: 'backwaters',
    name: 'Gutti vankaya',
    description:
      'Baby brinjals stuffed with roasted peanut, sesame, coconut and tamarind masala.',
    price: 0,
    pricePending: true,
    priceLabel: 'Price pending',
    veg: true,
    popular: true,
    hot: false,
  },

  // Biryanis & Chinese (4)
  {
    id: 'andhra-chicken-biryani',
    category: 'malabar',
    name: 'Andhra chicken biryani',
    description:
      'Fragrant basmati rice layered with spiced chicken, fried onions, mint and ghee, served with mirchi ka salan and raita.',
    price: 0,
    pricePending: true,
    priceLabel: 'Price pending',
    veg: false,
    popular: true,
    hot: true,
  },
  {
    id: 'mutton-dum-biryani',
    category: 'malabar',
    name: 'Mutton dum biryani',
    description:
      'Slow-cooked tender mutton sealed under dum with saffron rice, whole spices and caramelised shallots.',
    price: 0,
    pricePending: true,
    priceLabel: 'Price pending',
    veg: false,
    popular: true,
    hot: true,
  },
  {
    id: 'veg-manchurian',
    category: 'malabar',
    name: 'Veg manchurian',
    description:
      'Crisp vegetable dumplings tossed in a savoury ginger-garlic and soy glaze.',
    price: 0,
    pricePending: true,
    priceLabel: 'Price pending',
    veg: true,
    popular: false,
    hot: false,
  },
  {
    id: 'chicken-fried-rice',
    category: 'malabar',
    name: 'Chicken fried rice',
    description:
      'High-flame wok-tossed rice with egg, tender chicken strips, spring onion and white pepper.',
    price: 0,
    pricePending: true,
    priceLabel: 'Price pending',
    veg: false,
    popular: false,
    hot: false,
  },

  // Rice & breads (4)
  {
    id: 'veg-thali',
    category: 'rice',
    name: 'Andhra veg thali',
    description:
      'Steamed rice served with pappu, sambar, rasam, seasonal fry, pickle, curd and crisp pappadam.',
    price: 0,
    pricePending: true,
    priceLabel: 'Price pending',
    veg: true,
    popular: true,
    hot: false,
  },
  {
    id: 'butter-naan',
    category: 'rice',
    name: 'Butter naan',
    description:
      'Soft tandoor-baked flatbread brushed with melted butter.',
    price: 0,
    pricePending: true,
    priceLabel: 'Price pending',
    veg: true,
    popular: true,
    hot: false,
  },
  {
    id: 'curd-rice',
    category: 'rice',
    name: 'Curd rice',
    description:
      'Chilled tempered yoghurt rice with mustard seed, curry leaf, ginger and pomegranate.',
    price: 0,
    pricePending: true,
    priceLabel: 'Price pending',
    veg: true,
    popular: false,
    hot: false,
  },
  {
    id: 'jeera-rice',
    category: 'rice',
    name: 'Jeera rice',
    description:
      'Fluffy basmati rice tempered with whole cumin seeds and ghee.',
    price: 0,
    pricePending: true,
    priceLabel: 'Price pending',
    veg: true,
    popular: false,
    hot: false,
  },

  // Sweets (2)
  {
    id: 'double-ka-meetha',
    category: 'sweet',
    name: 'Double ka meetha',
    description:
      'Ghee-toasted bread pudding soaked in cardamom-saffron syrup and topped with roasted cashews.',
    price: 0,
    pricePending: true,
    priceLabel: 'Price pending',
    veg: true,
    popular: true,
    hot: false,
  },
  {
    id: 'gulab-jamun',
    category: 'sweet',
    name: 'Gulab jamun',
    description:
      'Warm milk-solid dumplings steeped in rose and cardamom sugar syrup.',
    price: 0,
    pricePending: true,
    priceLabel: 'Price pending',
    veg: true,
    popular: false,
    hot: false,
  },

  // Beverages (4)
  {
    id: 'filter-coffee',
    category: 'drinks',
    name: 'South Indian filter coffee',
    description:
      'Freshly brewed chicory-blend decoction frothed with hot milk in a traditional davara tumbler.',
    price: 0,
    pricePending: true,
    priceLabel: 'Price pending',
    veg: true,
    popular: true,
    hot: false,
  },
  {
    id: 'buttermilk',
    category: 'drinks',
    name: 'Spiced buttermilk (Majjiga)',
    description:
      'Cool churned yoghurt seasoned with crushed ginger, green chilli, coriander and curry leaves.',
    price: 0,
    pricePending: true,
    priceLabel: 'Price pending',
    veg: true,
    popular: false,
    hot: false,
  },
  {
    id: 'fresh-lime-soda',
    category: 'drinks',
    name: 'Fresh lime soda',
    description:
      'Pressed lime, sparkling soda and a pinch of salt — sweet, salted or both.',
    price: 0,
    pricePending: true,
    priceLabel: 'Price pending',
    veg: true,
    popular: false,
    hot: false,
  },
  {
    id: 'badam-milk',
    category: 'drinks',
    name: 'Chilled badam milk',
    description:
      'Slow-simmered almond and saffron milk served chilled with slivered pistachios.',
    price: 0,
    pricePending: true,
    priceLabel: 'Price pending',
    veg: true,
    popular: true,
    hot: false,
  },
];

export const SUNDAY_SADYA: SadyaFeastInfo = {
  id: 'sunday-sadya',
  category: 'sadya',
  title: 'Andhra family meals',
  subtitle: 'Traditional Vijayawada thali & sharing platters.',
  pricePerHead: 0,
  priceLabel: 'Price pending',
  dishCount: 12,
  schedule: 'Daily, 11:00 AM – 10:30 PM (unconfirmed)',
  description:
    'A comforting Andhra meal spread featuring steamed rice, pappu, sambar, rasam, seasonal vegetable fry, gongura or mango pickle, curd, pappadam and a sweet.',
  highlights: [
    'Steamed rice & ghee pappu',
    'Sambar & pepper rasam',
    'Seasonal Andhra vegetable fry',
    'Avakaya & gongura pickles',
    'Curd, pappadam & sweet',
  ],
  note: 'Exact thali items and INR pricing are pending owner confirmation. Third-party listings estimate ~₹800 for two.',
};

export const HOW_TO_EAT_STEPS: HowToEatStep[] = [
  {
    step: '01',
    title: 'Start with tiffins',
    description:
      'Begin with crisp Ghee Karam Dosa, Butter Dosa or hot punugulu straight off the tawa with fresh chutneys.',
  },
  {
    step: '02',
    title: 'Share Andhra mains',
    description:
      'Pair Andhra Chicken Biryani, Kodi Vepudu or Fish Curry with soft butter naan and traditional family meals.',
  },
  {
    step: '03',
    title: 'Finish with a sweet',
    description:
      'Cool down with spiced buttermilk, warm Double ka Meetha or a frothy glass of South Indian filter coffee.',
  },
];

export const WHATS_ON_CARDS: WhatsOnCard[] = [
  {
    index: '01',
    title: 'Tiffins & snacks',
    priceLabel: 'Price pending',
    description:
      'Crisp Ghee Karam Dosa, Butter Dosa and evening starters made fresh to order.',
    href: '/menu',
    photoId: 'card-lunch',
  },
  {
    index: '02',
    title: 'Andhra meals',
    priceLabel: 'Price pending',
    description:
      'Wholesome homestyle thalis with pappu, sambar, rasam, pickles and seasonal curries.',
    href: '/menu#sadya',
    photoId: 'card-feast',
  },
  {
    index: '03',
    title: 'Biryanis & grills',
    priceLabel: 'Price pending',
    description:
      'Aromatic Andhra Chicken Biryani, Mutton Dum Biryani and fiery Kodi Vepudu.',
    href: '/menu',
    photoId: 'card-dinner',
  },
  {
    index: '04',
    title: 'Family dining',
    priceLabel: '~₹800 for two (est.)',
    description:
      'Comfortable group seating at Mylurai Centre, Gollapudi Y-Junction for family dinners.',
    href: '/private-dining',
    photoId: 'card-private',
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'guntur',
    index: '01',
    title: 'Andhra spice',
    region: 'Coastal Andhra & Guntur',
    body: 'Andhra cooking is built on bold sun-dried chillies, tamarind, curry leaves and freshly ground podis that give every dish unmistakable warmth.',
    photoId: 'story-hills',
  },
  {
    id: 'krishna',
    index: '02',
    title: 'Krishna delta',
    region: 'Vijayawada & river plains',
    body: 'Along the fertile Krishna river plains, paddy fields, gongura greens and tangy pickles shape the everyday rhythms of the family dining table.',
    photoId: 'story-muziris',
  },
  {
    id: 'tiffins',
    index: '03',
    title: 'Tiffin craft',
    region: 'Mornings & evenings',
    body: 'From crisp Ghee Karam Dosa and Butter Dosa to hot punugulu, fermented batters and fresh coconut-peanut chutneys are prepared daily.',
    photoId: 'story-kochi',
  },
  {
    id: 'biryani',
    index: '04',
    title: 'Biryani & wok',
    region: 'Family favourites',
    body: 'Alongside traditional Andhra meals and curries, our kitchen serves aromatic dum biryanis and crowd-pleasing Indo-Chinese starters.',
    photoId: 'story-kozhikode',
  },
  {
    id: 'gollapudi',
    index: '05',
    title: 'Gollapudi',
    region: 'Mylurai Centre, Y-Junction',
    body: 'Located at Mylurai Centre, 10-22, Y-Junction in Gollapudi, Varnam Kitchen & Family Restaurant welcomes families across Vijayawada.',
    photoId: 'story-london',
  },
];

export const STORY_STATS: StoryStat[] = [
  {
    value: 800,
    label: 'Est. for two (₹)',
    detail: 'Approximate cost for two noted on third-party dining directories.',
  },
  {
    value: 4,
    label: 'Cuisine styles',
    detail: 'Andhra meals, South Indian tiffins, biryanis and Chinese.',
  },
  {
    value: 7,
    label: 'Days a week',
    detail: 'Listed daily from 11:00 AM to 10:30 PM (awaiting owner confirmation).',
  },
];

export const PRIVATE_DINING_FORMATS: PrivateDiningFormat[] = [
  {
    id: 'sadya',
    name: 'Family meals',
    tagline: 'Traditional Andhra thali service',
    priceLabel: 'Price pending',
    minGuests: 6,
    maxGuests: 24,
    description:
      'Wholesome Andhra vegetarian or non-vegetarian meal spreads arranged for family gatherings and weekend lunches.',
    includes: [
      'Andhra thali staples & pickles',
      'Choice of veg or non-veg curries',
      'Sweet & buttermilk service',
    ],
  },
  {
    id: 'feast',
    name: 'Group feast',
    tagline: 'Biryani, grills & Chinese sharing',
    priceLabel: 'Price pending',
    minGuests: 10,
    maxGuests: 40,
    description:
      'A table-wide spread of starters, Kodi Vepudu, Chilli Chicken, biryanis, curries and breads for birthdays and get-togethers.',
    includes: [
      'Veg & non-veg starters',
      'Andhra Chicken or Mutton Biryani',
      'Breads, curries & dessert',
    ],
  },
  {
    id: 'whole-room',
    name: 'Family celebration',
    tagline: 'Large group dining in Gollapudi',
    priceLabel: 'By inquiry',
    minGuests: 25,
    maxGuests: 60,
    description:
      'Custom group dining arrangements at Mylurai Centre, Y-Junction — contact the restaurant directly once phone details are confirmed.',
    includes: [
      'Dedicated group seating',
      'Customised Andhra & tiffin menu',
      'Flexible lunch or dinner slots',
    ],
  },
];

export const PHOTO_METADATA: PhotoMeta[] = [
  {
    id: 'hero-room',
    usage: 'Home hero full-bleed dining room (illustrative demo)',
    width: 1800,
    height: 1207,
    aspectRatio: '1800 / 1207',
    alt: 'Illustrative family dining room interior for Varnam Kitchen & Family Restaurant',
    replica: 'placeholder',
  },
  {
    id: 'about-table',
    usage: 'Home dining table portrait (illustrative demo)',
    width: 1450,
    height: 1800,
    aspectRatio: '1450 / 1800',
    alt: 'Illustrative South Indian meal spread with curries and breads',
    replica: 'placeholder',
  },
  {
    id: 'about-kitchen',
    usage: 'Home kitchen landscape (illustrative demo)',
    width: 1800,
    height: 1344,
    aspectRatio: '1800 / 1344',
    alt: 'Illustrative kitchen pass tempering curry leaves and mustard seeds',
    replica: 'placeholder',
  },
  {
    id: 'card-dinner',
    usage: "What's on — Biryanis & grills (illustrative demo)",
    width: 1344,
    height: 1800,
    aspectRatio: '1344 / 1800',
    alt: 'Illustrative spiced biryani served in a traditional pot',
    replica: 'placeholder',
  },
  {
    id: 'card-lunch',
    usage: "What's on — Tiffins & snacks (illustrative demo)",
    width: 1344,
    height: 1800,
    aspectRatio: '1344 / 1800',
    alt: 'Illustrative crisp South Indian dosa served with chutneys',
    replica: 'placeholder',
  },
  {
    id: 'card-feast',
    usage: "What's on — Andhra meals (illustrative demo)",
    width: 1344,
    height: 1800,
    aspectRatio: '1344 / 1800',
    alt: 'Illustrative traditional South Indian banana-leaf vegetarian meal',
    replica: 'placeholder',
  },
  {
    id: 'card-private',
    usage: "What's on — Family dining (illustrative demo)",
    width: 1344,
    height: 1800,
    aspectRatio: '1344 / 1800',
    alt: 'Illustrative group dining table set for family celebrations',
    replica: 'placeholder',
  },
  {
    id: 'footer-shopfront',
    usage: 'Footer CTA card shopfront (illustrative demo)',
    width: 1800,
    height: 1349,
    aspectRatio: '1800 / 1349',
    alt: 'Illustrative restaurant frontage at dusk (demo asset)',
    replica: 'placeholder',
  },
  {
    id: 'story-hills',
    usage: 'Story chapter 01 — Andhra spice (illustrative demo)',
    width: 1800,
    height: 1344,
    aspectRatio: '1800 / 1344',
    alt: 'Illustrative kitchen tempering whole spices and curry leaves',
    replica: 'placeholder',
  },
  {
    id: 'story-muziris',
    usage: 'Story chapter 02 — Krishna delta (illustrative demo)',
    width: 1450,
    height: 1800,
    aspectRatio: '1450 / 1800',
    alt: 'Illustrative South Indian meal platter and spices',
    replica: 'placeholder',
  },
  {
    id: 'story-kochi',
    usage: 'Story chapter 03 — Tiffin craft (illustrative demo)',
    width: 1800,
    height: 1207,
    aspectRatio: '1800 / 1207',
    alt: 'Illustrative homestyle South Indian curry and tiffin platter',
    replica: 'placeholder',
  },
  {
    id: 'story-kozhikode',
    usage: 'Story chapter 04 — Biryani & wok (illustrative demo)',
    width: 1344,
    height: 1800,
    aspectRatio: '1344 / 1800',
    alt: 'Illustrative spiced biryani served in a pot',
    replica: 'placeholder',
  },
  {
    id: 'story-london',
    usage: 'Story chapter 05 — Gollapudi (illustrative demo)',
    width: 1800,
    height: 1349,
    aspectRatio: '1800 / 1349',
    alt: 'Illustrative restaurant exterior at dusk (demo asset)',
    replica: 'placeholder',
  },
];

export const PHOTO_BY_ID: Record<string, PhotoMeta> = Object.fromEntries(
  PHOTO_METADATA.map((photo) => [photo.id, photo])
);
