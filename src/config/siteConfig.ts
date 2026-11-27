export const SITE_URL_CONFIG = {
  /**
   * Set VITE_SITE_URL in your deployment environment (e.g. https://www.yourdomain.com)
   * when connecting your custom domain. No temporary domain is hardcoded.
   */
  envSiteUrl: (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/+$/, '') || '',
  gscVerificationToken: (import.meta.env.VITE_GSC_VERIFICATION as string | undefined) || '',
  gaMeasurementId: (import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined) || '',
};

export function getSiteUrl(): string {
  if (SITE_URL_CONFIG.envSiteUrl) {
    return SITE_URL_CONFIG.envSiteUrl;
  }
  if (typeof window !== 'undefined' && window.location?.origin) {
    return window.location.origin;
  }
  return '';
}

export const HOTEL_INFO = {
  name: 'Hills and Valley Resorts – Jungle Villa',
  shortName: 'Hills & Valley',
  category: '3-Star Resort Hotel',
  rating: 4.3,
  ratingScale: 5,
  reviewCountText: 'Approximately 1.4K Reviews',
  reviewCountCompact: '~1.4K Google Reviews',
  locationShort: 'Kantabamsuguda, Araku Region, Andhra Pradesh',
  addressLines: [
    'Near Jyothi Cinema Theatre,',
    'Araku - Visakhapatnam Road,',
    'Kantabamsuguda,',
    'Andhra Pradesh 531149, India.',
  ],
  fullAddress:
    'Near Jyothi Cinema Theatre, Araku - Visakhapatnam Road, Kantabamsuguda, Andhra Pradesh 531149, India',
  mapsShareLink: 'https://share.google/C8RuzXfmXNjbj8C9l',
  mapsDirectionsOrigin:
    'Hills and Valley Resorts – Jungle Villa, Near Jyothi Cinema Theatre, Araku - Visakhapatnam Road, Kantabamsuguda, Andhra Pradesh 531149, India',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Hills+and+Valley+Resorts+Jungle+Villa+Kantabamsuguda+Araku+Andhra+Pradesh+531149&t=&z=14&ie=UTF8&iwloc=&output=embed',
  email: 'support.reservation.desk@gmail.com',
  whatsappChannelLabel: 'WhatsApp Booking',
} as const;

// Strictly used only to construct outbound https://wa.me links; never rendered as visible text.
const WHATSAPP_ENDPOINT = 'https://wa.me/916207799112';

export interface BookingEnquiryPayload {
  guestName?: string;
  checkIn?: string;
  checkOut?: string;
  adults?: string | number;
  children?: string | number;
  rooms?: string | number;
  roomCategory?: string;
  specialRequirements?: string;
  subject?: string;
}

export function buildWhatsAppBookingUrl(payload: BookingEnquiryPayload = {}): string {
  const lines = [
    payload.subject ||
      'Hello, I would like to enquire about booking a room at Hills and Valley Resorts – Jungle Villa.',
    '',
    `Guest Name: ${payload.guestName?.trim() || 'To be shared'}`,
    `Check-in Date: ${payload.checkIn || 'Flexible / To be confirmed'}`,
    `Check-out Date: ${payload.checkOut || 'Flexible / To be confirmed'}`,
    `Adults: ${payload.adults ?? '2'}`,
    `Children: ${payload.children ?? '0'}`,
    `Number of Rooms: ${payload.rooms ?? '1'}`,
    `Room Category: ${payload.roomCategory || 'Please suggest suitable category'}`,
    `Special Requirements: ${payload.specialRequirements?.trim() || 'None'}`,
    '',
    'Please share room availability, tariff and booking information.',
  ];
  return `${WHATSAPP_ENDPOINT}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildWhatsAppCustomEnquiryUrl(message: string): string {
  return `${WHATSAPP_ENDPOINT}?text=${encodeURIComponent(message)}`;
}

export const MEDIA_ASSETS = {
  heroVilla: {
    src: '/src/assets/images/hero_jungle_villa_1795746458817.jpg',
    alt: 'Misty mountain hillside resort villa surrounded by green gardens and forest trees in Araku Valley',
    caption: 'Jungle Villa architectural preview amidst Eastern Ghats greenery',
  },
  roomInterior: {
    src: '/src/assets/images/room_deluxe_interior_1795746459444.jpg',
    alt: 'Warm teak wood resort bedroom interior with window overlooking misty Araku hills',
    caption: 'Illustrative hillside room ambiance with natural valley views',
  },
  diningTerrace: {
    src: '/src/assets/images/resort_dining_terrace_1795746459638.jpg',
    alt: 'Open-air hillside dining table with South Indian breakfast and Araku coffee overlooking green mountains',
    caption: 'Breakfast & filter coffee terrace inspiration overlooking the valley',
  },
  coffeeValley: {
    src: '/src/assets/images/araku_coffee_valley_1795746459499.jpg',
    alt: 'Lush green terraced coffee plantations and misty hills across Araku Valley in Andhra Pradesh',
    caption: 'Araku Valley shade-grown coffee slopes and morning mist',
  },
  waterfallScenery: {
    src: '/src/assets/images/araku_waterfall_caves_1795746459753.jpg',
    alt: 'Multi-tiered waterfall flowing over smooth rock boulders in green forest of the Araku region',
    caption: 'Natural mountain cascades in the Araku and Ananthagiri region',
  },
} as const;

export const ALL_PAGE_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Rooms', path: '/rooms' },
  { label: 'Amenities', path: '/amenities' },
  { label: 'Restaurant & Dining', path: '/restaurant' },
  { label: 'Activities', path: '/activities' },
  { label: 'Nearby Tourist Places', path: '/nearby-places' },
  { label: 'Araku Travel Guide', path: '/araku-travel-guide' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Location & Contact', path: '/contact' },
  { label: 'FAQ', path: '/faq' },
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Terms & Conditions', path: '/terms-and-conditions' },
  { label: 'Booking Policy', path: '/booking-policy' },
  { label: 'Cancellation Policy', path: '/cancellation-policy' },
  { label: 'Refund Policy', path: '/refund-policy' },
] as const;
