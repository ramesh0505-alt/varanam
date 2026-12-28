export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  aspectRatio: string;
  isIllustrativeDemo: true;
  attributionLabel: string;
}

const DEMO_ATTRIBUTION = 'Illustrative demo photography (awaiting owner photos)';

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'dining-room',
    src: '/photos/dining-room.jpg',
    alt: 'Illustrative family dining room interior for Varnam Kitchen & Family Restaurant',
    aspectRatio: '1800 / 1207',
    isIllustrativeDemo: true,
    attributionLabel: DEMO_ATTRIBUTION,
  },
  {
    id: 'shopfront',
    src: '/photos/shopfront.jpg',
    alt: 'Illustrative restaurant frontage at dusk (demo asset)',
    aspectRatio: '1800 / 1349',
    isIllustrativeDemo: true,
    attributionLabel: DEMO_ATTRIBUTION,
  },
  {
    id: 'dosa-stone',
    src: '/photos/dosa-stone.jpg',
    alt: 'Illustrative crisp South Indian dosa served with chutneys',
    aspectRatio: '1344 / 1800',
    isIllustrativeDemo: true,
    attributionLabel: DEMO_ATTRIBUTION,
  },
  {
    id: 'biryani-wood',
    src: '/photos/biryani-wood.jpg',
    alt: 'Illustrative spiced biryani served in a traditional pot',
    aspectRatio: '1344 / 1800',
    isIllustrativeDemo: true,
    attributionLabel: DEMO_ATTRIBUTION,
  },
  {
    id: 'full-table',
    src: '/photos/full-table.jpg',
    alt: 'Illustrative South Indian family spread with curries and breads',
    aspectRatio: '1450 / 1800',
    isIllustrativeDemo: true,
    attributionLabel: DEMO_ATTRIBUTION,
  },
  {
    id: 'kitchen',
    src: '/photos/kitchen.jpg',
    alt: 'Illustrative kitchen pass tempering spices and curry leaves',
    aspectRatio: '1800 / 1344',
    isIllustrativeDemo: true,
    attributionLabel: DEMO_ATTRIBUTION,
  },
  {
    id: 'sadya-brass',
    src: '/photos/sadya-brass.jpg',
    alt: 'Illustrative traditional banana-leaf vegetarian meal spread',
    aspectRatio: '1344 / 1800',
    isIllustrativeDemo: true,
    attributionLabel: DEMO_ATTRIBUTION,
  },
  {
    id: 'friends-dinner',
    src: '/photos/friends-dinner.jpg',
    alt: 'Illustrative group dining table set for family celebrations',
    aspectRatio: '1344 / 1800',
    isIllustrativeDemo: true,
    attributionLabel: DEMO_ATTRIBUTION,
  },
  {
    id: 'meen-curry-oak',
    src: '/photos/meen-curry-oak.jpg',
    alt: 'Illustrative coastal fish curry simmered with tamarind and spices',
    aspectRatio: '1450 / 1800',
    isIllustrativeDemo: true,
    attributionLabel: DEMO_ATTRIBUTION,
  },
  {
    id: 'kappa-meen',
    src: '/photos/kappa-meen.jpg',
    alt: 'Illustrative homestyle South Indian curry platter',
    aspectRatio: '1800 / 1207',
    isIllustrativeDemo: true,
    attributionLabel: DEMO_ATTRIBUTION,
  },
];
