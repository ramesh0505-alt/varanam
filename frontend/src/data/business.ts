export interface BusinessAddress {
  street: string;
  area: string;
  city: string;
  state: string;
  postcode: string;
  full: string;
}

export interface BusinessHourRow {
  day: string;
  hours: string;
}

export interface BusinessInfo {
  name: string;
  shortName: string;
  tagline: string;
  address: BusinessAddress;
  phoneStatus: string;
  phoneDisplay: string;
  phoneHref: string | null;
  emailDisplay: string;
  hours: BusinessHourRow[];
  googleKgmid: string;
  sourceUrl: string;
  legalNotice: string;
}

/**
 * Centralized verified & pending business metadata for Varnam Kitchen & Family Restaurant.
 *
 * Phone note: Third-party directories list conflicting numbers (+91 85002 51351 on Magicpin
 * vs legacy +91 84990 31656). Neither is published as final until confirmed by the owner.
 */
export const BUSINESS_INFO: BusinessInfo = {
  name: 'Varnam Kitchen & Family Restaurant',
  shortName: 'Varnam',
  tagline: 'Andhra flavours & family dining in Gollapudi.',
  address: {
    street: 'Mylurai Centre, 10-22, Y-Junction',
    area: 'Gollapudi',
    city: 'Vijayawada',
    state: 'Andhra Pradesh',
    postcode: '521225',
    full: 'Mylurai Centre, 10-22, Y-Junction, Gollapudi, Vijayawada, Andhra Pradesh 521225',
  },
  phoneStatus: 'Pending owner confirmation',
  phoneDisplay: 'Pending owner confirmation',
  phoneHref: null,
  emailDisplay: 'Pending owner confirmation',
  hours: [{ day: 'Mon–Sun', hours: '11:00 AM – 10:30 PM (unconfirmed)' }],
  googleKgmid: '/g/11nqlvcs80',
  sourceUrl: 'https://share.google/ARwuJI9q2KzHcoxkl',
  legalNotice:
    'DEMO SITE: MENU PRICES, PHONE & HOURS REQUIRE OWNER CONFIRMATION. PHOTOS ARE ILLUSTRATIVE DEMO ASSETS.',
};
