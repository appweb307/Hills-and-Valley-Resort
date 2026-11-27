import { MEDIA_ASSETS } from './siteConfig';

export interface RoomCategory {
  slug: string;
  name: string;
  shortLabel: string;
  guestGuidance: string;
  maxAdultsRecommended: number;
  summary: string;
  description: string;
  verifiedFeatures: string[];
  selectRoomNotes: string[];
  tariffDisplay: string;
  taxNote: string;
  isTariffConfirmed: boolean;
  images: { src: string; alt: string; label: string }[];
}

/**
 * UNVERIFIED DRAFT IMPORT FROM EXTERNAL SOURCE:
 * Source inspected: https://room-category-price-list.lovable.app/
 * Reason held in draft: The external Lovable catalog did not contain a verified property header
 * confirming ownership by Hills and Valley Resorts – Jungle Villa, and included unverified
 * items (e.g., private swimming pool, ₹5,000–₹25,000 tariffs) that conflict with Google Hotels
 * verified property facilities.
 *
 * Replace or promote entries into PUBLISHED_ROOM_CATEGORIES ONLY after written confirmation
 * from Hills and Valley Resorts – Jungle Villa management.
 */
export interface UnverifiedImportedRoomDraft {
  sourceUrl: string;
  verifiedForHillsAndValley: false;
  verificationStatus: 'UNVERIFIED_DRAFT_DO_NOT_PUBLISH_PRICES';
  importedCategories: {
    name: string;
    occupancy: string;
    unverifiedPrice: string;
    priceSubtext: string;
    unverifiedAmenities: string[];
  }[];
}

export const UNVERIFIED_LOVABLE_IMPORT_DRAFT: UnverifiedImportedRoomDraft = {
  sourceUrl: 'https://room-category-price-list.lovable.app/',
  verifiedForHillsAndValley: false,
  verificationStatus: 'UNVERIFIED_DRAFT_DO_NOT_PUBLISH_PRICES',
  importedCategories: [
    {
      name: 'Non-AC Room',
      occupancy: '2 Adults',
      unverifiedPrice: '₹5,000',
      priceSubtext: '/ night',
      unverifiedAmenities: ['Breakfast', 'Free Wi-Fi', 'LED / Smart TV', 'Attached Bathroom', 'Ceiling Fan'],
    },
    {
      name: 'AC Deluxe Room',
      occupancy: '2 Pax',
      unverifiedPrice: '₹7,500 + Tax',
      priceSubtext: '/ night',
      unverifiedAmenities: ['Breakfast', 'Window View', 'Free Wi-Fi', 'LED / Smart TV', 'Attached Bathroom', 'Air Conditioning'],
    },
    {
      name: 'AC Double Room',
      occupancy: '2–3 Pax',
      unverifiedPrice: '₹8,500 + Tax',
      priceSubtext: '/ night',
      unverifiedAmenities: ['Breakfast & Lunch', 'Valley View', 'Free Wi-Fi', 'LED / Smart TV', 'Attached Bathroom', 'Air Conditioning'],
    },
    {
      name: 'AC Family Room',
      occupancy: '3 Pax',
      unverifiedPrice: '₹10,000 + Tax',
      priceSubtext: '/ night',
      unverifiedAmenities: ['Breakfast & Lunch', 'Mountain View', 'Free Wi-Fi', 'LED / Smart TV', 'Attached Bathroom', 'Air Conditioning'],
    },
    {
      name: 'AC Suites Room',
      occupancy: '2–3 Pax',
      unverifiedPrice: '₹20,000',
      priceSubtext: '/ night',
      unverifiedAmenities: ['Private Cottage', 'Balcony View', 'Breakfast, Lunch & Dinner', 'Free Wi-Fi', 'LED / Smart TV', 'Attached Bathroom'],
    },
    {
      name: 'AC Suites Loft Room',
      occupancy: 'Premium Suite',
      unverifiedPrice: '₹25,000 + Tax',
      priceSubtext: '/ night',
      unverifiedAmenities: ['Breakfast, Lunch & Dinner', 'Premium Private Cottage', 'Private Swimming Pool', 'Free Wi-Fi', 'Bathtub', '2 King Size Beds'],
    },
  ],
};

/**
 * PUBLISHED ACCOMMODATION CATEGORIES (Inquiry-First & Factually Grounded)
 * Update `tariffDisplay` and set `isTariffConfirmed: true` once exact seasonal tariffs
 * and taxes are confirmed by Hills and Valley Resorts – Jungle Villa.
 */
export const PUBLISHED_ROOM_CATEGORIES: RoomCategory[] = [
  {
    slug: 'standard-non-ac-retreat',
    name: 'Standard Nature Retreat (Non-AC)',
    shortLabel: 'Non-AC Stay',
    guestGuidance: 'Enquire for 2 Adults / Couple Stay',
    maxAdultsRecommended: 2,
    summary:
      'Comfortable mountain-climate accommodation designed for Araku’s naturally cool evenings, with private bathroom and shower.',
    description:
      'Well-suited for guests visiting Araku Valley during pleasant hill-station weather who prefer natural mountain air circulation. Every stay includes an attached private bathroom with shower, access to Free Wi-Fi, Free Parking, and 24-hour front desk support. Confirm specific bedding layout and current room tariff directly with the reservation desk.',
    verifiedFeatures: [
      'Private bathroom & shower',
      'Free Wi-Fi access',
      'Free on-site parking',
      '24-hour front desk assistance',
      'Room service available',
    ],
    selectRoomNotes: [
      'Breakfast available at an additional charge',
      'Coffee maker or refrigerator availability depends on specific room allocation',
    ],
    tariffDisplay: 'Tariff confirmed on WhatsApp enquiry',
    taxNote: 'Applicable taxes & seasonal rates shared by the reservation desk prior to confirmation.',
    isTariffConfirmed: false,
    images: [
      {
        src: MEDIA_ASSETS.roomInterior.src,
        alt: 'Illustrative teak wood guest room ambiance with misty mountain window view',
        label: 'Room Ambiance Preview',
      },
      {
        src: MEDIA_ASSETS.heroVilla.src,
        alt: 'Hills and Valley Resorts Jungle Villa exterior garden surroundings preview',
        label: 'Resort Surroundings',
      },
      {
        src: MEDIA_ASSETS.coffeeValley.src,
        alt: 'Green Araku Valley hills surrounding Kantabamsuguda',
        label: 'Valley Landscape',
      },
    ],
  },
  {
    slug: 'air-conditioned-comfort-room',
    name: 'Air-Conditioned Comfort Room',
    shortLabel: 'AC Room',
    guestGuidance: 'Enquire for 2–3 Guests',
    maxAdultsRecommended: 3,
    summary:
      'Climate-controlled room category featuring air conditioning, private bathroom with shower, and select in-room refreshments.',
    description:
      'Ideal for travellers seeking climate-controlled comfort throughout the year in Kantabamsuguda. Listed Google Hotels facilities note air conditioning in select rooms along with refrigerators, minibars, and coffee makers available in select units—please mention your exact preference when submitting your WhatsApp booking enquiry.',
    verifiedFeatures: [
      'Air conditioning (in designated AC rooms)',
      'Private bathroom & shower',
      'Free Wi-Fi connectivity',
      'Room service & 24-hour front desk',
      'Free parking on property',
    ],
    selectRoomNotes: [
      'Refrigerator, minibar & coffee maker available in select rooms (confirm at enquiry)',
      'Breakfast available at an additional charge',
    ],
    tariffDisplay: 'Tariff confirmed on WhatsApp enquiry',
    taxNote: 'Applicable taxes, extra-person charges & meal plan options confirmed directly.',
    isTariffConfirmed: false,
    images: [
      {
        src: MEDIA_ASSETS.roomInterior.src,
        alt: 'Illustrative air-conditioned resort room interior overlooking Araku Valley greenery',
        label: 'Bedroom Interior Preview',
      },
      {
        src: MEDIA_ASSETS.diningTerrace.src,
        alt: 'Resort breakfast and Araku coffee dining preview',
        label: 'Dining Option',
      },
      {
        src: MEDIA_ASSETS.heroVilla.src,
        alt: 'Garden pathways and cottage architecture preview',
        label: 'Garden Setting',
      },
    ],
  },
  {
    slug: 'family-jungle-villa-stay',
    name: 'Family & Group Stay Accommodation',
    shortLabel: 'Family Room',
    guestGuidance: 'Enquire for Families & Children',
    maxAdultsRecommended: 4,
    summary:
      'Spacious family-friendly stay option near Kantabamsuguda with child-friendly resort grounds and flexible room combinations.',
    description:
      'Tailored for families and small groups exploring Araku Valley together. Hills and Valley Resorts – Jungle Villa provides child-friendly facilities, convenient access to the on-site restaurant, free parking for family vehicles, and easy walking proximity to the Tribal Museum Araku.',
    verifiedFeatures: [
      'Child-friendly resort environment',
      'Private bathroom & shower',
      'On-site restaurant & room service',
      'Free parking for family vehicles',
      'Free Wi-Fi & 24-hour front desk',
    ],
    selectRoomNotes: [
      'AC / Non-AC configuration and extra bedding confirmed on enquiry',
      'Refrigerator & coffee maker available in select rooms',
      'Breakfast available at an additional charge',
    ],
    tariffDisplay: 'Tariff confirmed on WhatsApp enquiry',
    taxNote: 'Family occupancy capacity, child policies & taxes confirmed by the desk.',
    isTariffConfirmed: false,
    images: [
      {
        src: MEDIA_ASSETS.heroVilla.src,
        alt: 'Lush family-friendly green lawn and villa exterior in Araku hills',
        label: 'Property Lawn Preview',
      },
      {
        src: MEDIA_ASSETS.roomInterior.src,
        alt: 'Comfortable family bedroom interior preview with forest window',
        label: 'Room Interior Preview',
      },
      {
        src: MEDIA_ASSETS.coffeeValley.src,
        alt: 'Panoramic green hills around Araku Valley',
        label: 'Surrounding Hills',
      },
    ],
  },
  {
    slug: 'jungle-cottage-villa-enquiry',
    name: 'Jungle Villa Cottage Stay',
    shortLabel: 'Jungle Cottage',
    guestGuidance: 'Enquire for Private Villa / Cottage Availability',
    maxAdultsRecommended: 3,
    summary:
      'Nature-immersed cottage stay experience surrounded by the peaceful greenery of Kantabamsuguda on the Araku–Visakhapatnam route.',
    description:
      'Designed for guests who want a peaceful hill-station atmosphere close to Araku’s forest air and valley viewpoints. Because exact cottage availability, AC configuration, and seasonal tariffs fluctuate with Araku travel demand, our reservation desk provides real-time cottage allocation and tariff quotes directly on WhatsApp or email.',
    verifiedFeatures: [
      'Peaceful nature-oriented resort setting',
      'Private bathroom & shower',
      'Free Wi-Fi & 24-hour front desk',
      'On-site restaurant & room service',
      'Meeting rooms available for small retreats',
    ],
    selectRoomNotes: [
      'Air conditioning, minibar, refrigerator & coffee maker in select units',
      'Breakfast available at an additional charge',
    ],
    tariffDisplay: 'Tariff confirmed on WhatsApp enquiry',
    taxNote: 'Exact cottage type, inclusions & GST details confirmed before booking.',
    isTariffConfirmed: false,
    images: [
      {
        src: MEDIA_ASSETS.heroVilla.src,
        alt: 'Serene jungle villa cottage surrounded by lush forest canopy',
        label: 'Jungle Villa Preview',
      },
      {
        src: MEDIA_ASSETS.roomInterior.src,
        alt: 'Timber resort cottage bedroom interior with valley view',
        label: 'Cottage Interior Preview',
      },
      {
        src: MEDIA_ASSETS.waterfallScenery.src,
        alt: 'Nearby Araku region natural waterfall scenery',
        label: 'Region Excursions',
      },
    ],
  },
];
