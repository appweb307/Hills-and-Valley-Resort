export interface AmenityItem {
  name: string;
  verificationNote: string;
  detail: string;
}

export interface AmenityCategory {
  id: string;
  title: string;
  summary: string;
  items: AmenityItem[];
}

export const AMENITIES_CATEGORIES: AmenityCategory[] = [
  {
    id: 'accommodation',
    title: 'Accommodation',
    summary: 'Core room comforts and private bathroom essentials listed for the property.',
    items: [
      {
        name: 'Private Bathroom & Shower',
        verificationNote: 'Listed on Google Hotels',
        detail: 'Attached private washrooms equipped with shower facilities for guest convenience.',
      },
      {
        name: 'Air Conditioning (Select Rooms)',
        verificationNote: 'Available in some rooms · Confirm on enquiry',
        detail: 'Both air-conditioned and non-AC room options are listed; confirm AC preference when booking.',
      },
      {
        name: 'Refrigerator (Select Rooms)',
        verificationNote: 'Available in some rooms · Confirm on enquiry',
        detail: 'In-room cooling storage available in designated room categories.',
      },
      {
        name: 'Minibar (Select Rooms)',
        verificationNote: 'Available in some rooms · Confirm on enquiry',
        detail: 'Available in select accommodation units; request confirmation via WhatsApp Booking.',
      },
      {
        name: 'Coffee Maker (Select Rooms)',
        verificationNote: 'Available in some rooms · Confirm on enquiry',
        detail: 'In-room tea/coffee preparation amenities offered in select room categories.',
      },
    ],
  },
  {
    id: 'food-and-dining',
    title: 'Food & Dining',
    summary: 'On-site dining convenience and in-room meal service.',
    items: [
      {
        name: 'On-Site Restaurant',
        verificationNote: 'Listed on Google Hotels',
        detail: 'Convenient resort dining space serving guests staying at the property.',
      },
      {
        name: 'Breakfast (Additional Charge)',
        verificationNote: 'Listed on Google Hotels · Confirm meal plan',
        detail: 'Breakfast is available at an additional charge unless included in a confirmed stay package.',
      },
      {
        name: 'Room Service',
        verificationNote: 'Listed on Google Hotels',
        detail: 'In-room dining assistance available; confirm service hours at check-in.',
      },
    ],
  },
  {
    id: 'guest-services',
    title: 'Guest Services',
    summary: 'Round-the-clock arrival and reception assistance.',
    items: [
      {
        name: '24-Hour Front Desk',
        verificationNote: 'Listed on Google Hotels',
        detail: 'Reception support available around the clock for check-in guidance and local travel queries.',
      },
      {
        name: 'Direct WhatsApp & Email Enquiry Desk',
        verificationNote: 'Official Reservation Channel',
        detail: 'Dedicated pre-arrival coordination for room allocation, group requirements, and directions.',
      },
    ],
  },
  {
    id: 'connectivity',
    title: 'Connectivity',
    summary: 'Stay connected during your hill-station retreat.',
    items: [
      {
        name: 'Free Wi-Fi',
        verificationNote: 'Listed on Google Hotels',
        detail: 'Complimentary wireless internet access available for guests (signal strength may vary in hill regions).',
      },
    ],
  },
  {
    id: 'parking',
    title: 'Parking',
    summary: 'Hassle-free arrival along the Araku – Visakhapatnam Road.',
    items: [
      {
        name: 'Free On-Site Parking',
        verificationNote: 'Listed on Google Hotels',
        detail: 'Complimentary parking space on site for private cars and family travel vehicles.',
      },
    ],
  },
  {
    id: 'family-facilities',
    title: 'Family Facilities',
    summary: 'Welcoming atmosphere for multi-generational family holidays.',
    items: [
      {
        name: 'Child-Friendly Facilities',
        verificationNote: 'Listed on Google Hotels',
        detail: 'Family-oriented grounds and welcoming setting suited for guests travelling with children.',
      },
    ],
  },
  {
    id: 'business-facilities',
    title: 'Business Facilities',
    summary: 'Functional space for group gatherings and small offsites.',
    items: [
      {
        name: 'Meeting Rooms',
        verificationNote: 'Listed on Google Hotels · Confirm availability',
        detail: 'Meeting room space listed for small group discussions or corporate hill-station gatherings.',
      },
    ],
  },
  {
    id: 'nature-and-leisure',
    title: 'Nature & Leisure',
    summary: 'Relaxed hill-station surroundings in Kantabamsuguda.',
    items: [
      {
        name: 'Green Hill-Station Setting',
        verificationNote: 'Property Location Feature',
        detail: 'Surrounded by the pleasant climate and greenery of the Araku region in the Eastern Ghats.',
      },
      {
        name: 'Easy Sightseeing Access',
        verificationNote: 'Located on Araku – Visakhapatnam Road',
        detail: 'Convenient base near Jyothi Cinema Theatre for exploring Araku Tribal Museum, gardens, waterfalls, and caves.',
      },
    ],
  },
];
