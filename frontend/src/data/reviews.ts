export interface GoogleReviewsStatus {
  available: boolean;
  reason: string;
}

export interface DirectoryRating {
  platform: 'Swiggy' | 'Magicpin' | 'EazyDiner' | 'Justdial';
  ratingLabel: string;
  summary: string;
  isGoogleReview: false;
}

export interface AuthorizedReview {
  id: string;
  author: string;
  rating: number;
  dateLabel: string;
  text: string;
  source: string;
}

export const GOOGLE_REVIEWS_STATUS: GoogleReviewsStatus = {
  available: false,
  reason:
    'Live Google Business Profile reviews and rating require an authorized Google Places API key or owner export.',
};

/**
 * Third-party directory ratings & summaries observed during research.
 * Strictly attributed to their respective platforms — NOT Google Business Profile.
 */
export const DIRECTORY_RATINGS: DirectoryRating[] = [
  {
    platform: 'Swiggy',
    ratingLabel: '~4.0 / 5',
    summary: 'Andhra meals, Ghee Karam Dosa, Butter Dosa',
    isGoogleReview: false,
  },
  {
    platform: 'Magicpin',
    ratingLabel: '4.5 / 5',
    summary: '~₹800 for two, Gollapudi Y-Junction',
    isGoogleReview: false,
  },
  {
    platform: 'EazyDiner',
    ratingLabel: '4.0 / 5',
    summary: 'Dining & table listing',
    isGoogleReview: false,
  },
  {
    platform: 'Justdial',
    ratingLabel: '~4.4 / 5',
    summary: 'Local customer feedback',
    isGoogleReview: false,
  },
];

/**
 * Authorized individual customer reviews.
 * Intentionally empty until owner-exported or fetched via an authorized Google Places API proxy.
 */
export const AUTHORIZED_REVIEWS: AuthorizedReview[] = [];
