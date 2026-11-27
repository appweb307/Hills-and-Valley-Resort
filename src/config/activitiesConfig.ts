import { HOTEL_INFO, MEDIA_ASSETS } from './siteConfig';

export interface ActivityExperience {
  id: string;
  title: string;
  providerType: 'Independent Local Attraction / Region Experience' | 'Resort Stay & On-Site Hospitality';
  location: string;
  approxTravelTime: string;
  description: string;
  visitorNotice: string;
  mapsDirectionsUrl: string;
  image: string;
  imageAlt: string;
}

function makeDirUrl(location: string): string {
  return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
    HOTEL_INFO.mapsDirectionsOrigin
  )}&destination=${encodeURIComponent(location)}`;
}

export const ARAKU_ACTIVITIES: ActivityExperience[] = [
  {
    id: 'araku-valley-sightseeing',
    title: 'Araku Valley Sightseeing',
    providerType: 'Independent Local Attraction / Region Experience',
    location: 'Araku Valley Circuit, Andhra Pradesh',
    approxTravelTime: 'Approx. 15–30 min by vehicle to key town landmarks',
    description:
      'Explore Araku’s tranquil valleys, botanical gardens, museums, and coffee-shaded avenues using Hills and Valley Resorts – Jungle Villa as your quiet base in Kantabamsuguda.',
    visitorNotice:
      'Sightseeing itineraries are arranged independently via local taxis or private vehicles; travel times vary with weather and holiday traffic.',
    mapsDirectionsUrl: makeDirUrl('Araku Valley, Andhra Pradesh'),
    image: MEDIA_ASSETS.coffeeValley.src,
    imageAlt: 'Lush green hills and plantations across Araku Valley',
  },
  {
    id: 'mountain-viewpoints',
    title: 'Mountain Viewpoints',
    providerType: 'Independent Local Attraction / Region Experience',
    location: 'Galikonda & Araku Valley View Points',
    approxTravelTime: 'Approx. 16–30 min by vehicle',
    description:
      'Take in sweeping Eastern Ghats vistas from high-altitude lookouts where forested ridges meet drifting highland clouds.',
    visitorNotice:
      'Exercise caution when stepping near roadside cliff edges along ghat highways and wear sturdy footwear.',
    mapsDirectionsUrl: makeDirUrl('Galikonda View Point, Araku Valley, Andhra Pradesh'),
    image: MEDIA_ASSETS.coffeeValley.src,
    imageAlt: 'Panoramic mountain ridges and mist over Galikonda and Araku viewpoints',
  },
  {
    id: 'nature-photography',
    title: 'Nature Photography',
    providerType: 'Resort Stay & On-Site Hospitality',
    location: 'Resort Grounds & Nearby Araku Pinery / Valleys',
    approxTravelTime: 'On-site & approx. 11 min by vehicle to Araku Pinery',
    description:
      'Capture morning mist drifting past the hills, dappled light in pine groves, and emerald forest canopies across the seasons.',
    visitorNotice:
      'Respect guest privacy on resort grounds and follow local forestry and museum photography rules at public attractions.',
    mapsDirectionsUrl: makeDirUrl('Araku Pinery, Araku Valley, Andhra Pradesh'),
    image: MEDIA_ASSETS.heroVilla.src,
    imageAlt: 'Golden hour morning light over green gardens and mountain mist',
  },
  {
    id: 'waterfall-sightseeing',
    title: 'Waterfall Sightseeing',
    providerType: 'Independent Local Attraction / Region Experience',
    location: 'Chaparai, Rana Jilleda, Katiki, Ananthagiri & Thatiguda Falls',
    approxTravelTime: 'Approx. 17–53 min by vehicle depending on waterfall',
    description:
      'Discover Araku and Ananthagiri’s natural cascades, from wide rock-sheet streams at Chaparai to forest-framed plunges at Katiki.',
    visitorNotice:
      'Rocks near cascades are slippery; avoid swimming in unfamiliar currents and depart before dusk.',
    mapsDirectionsUrl: makeDirUrl('Chaparai Water Cascade, Araku Valley, Andhra Pradesh'),
    image: MEDIA_ASSETS.waterfallScenery.src,
    imageAlt: 'Natural mountain waterfall surrounded by lush Eastern Ghats forest',
  },
  {
    id: 'coffee-plantation-experiences',
    title: 'Coffee Plantation Experiences',
    providerType: 'Independent Local Attraction / Region Experience',
    location: 'Araku Coffee Museum & Regional Plantations',
    approxTravelTime: 'Approx. 19 min by vehicle',
    description:
      'Learn how indigenous farmers nurture organic shade-grown Arabica coffee beneath silver oak canopies and taste freshly roasted Araku brews.',
    visitorNotice:
      'Public museum exhibits and tasting cafes operate independently; private plantation entry requires permission.',
    mapsDirectionsUrl: makeDirUrl('Araku Coffee Museum, Araku Valley, Andhra Pradesh'),
    image: MEDIA_ASSETS.diningTerrace.src,
    imageAlt: 'Steaming traditional Araku coffee served overlooking green slopes',
  },
  {
    id: 'local-culture-heritage',
    title: 'Local Culture & Heritage',
    providerType: 'Independent Local Attraction / Region Experience',
    location: 'Tribal Museum Araku & Giri Grama Darshini',
    approxTravelTime: 'Approx. 14 min walking (Museum) / 17 min by vehicle',
    description:
      'Gain thoughtful insight into the traditions, festivals, architecture, and daily life of the Eastern Ghats tribal communities.',
    visitorNotice:
      'Cultural venues are independent institutions; verify current opening hours and any cultural schedule locally.',
    mapsDirectionsUrl: makeDirUrl('Araku Tribal Museum, Araku Valley, Andhra Pradesh'),
    image: MEDIA_ASSETS.coffeeValley.src,
    imageAlt: 'Traditional village homes nestled amidst green hills in Araku',
  },
  {
    id: 'tribal-art-handicraft',
    title: 'Tribal Art & Handicraft Experiences',
    providerType: 'Independent Local Attraction / Region Experience',
    location: 'Tribal Museum Craft Stalls & Araku Markets',
    approxTravelTime: 'Approx. 14 min walking to Tribal Museum area',
    description:
      'Browse authentic bamboo craftwork, handloom textiles, wooden carvings, and local spices crafted by regional artisans.',
    visitorNotice:
      'Purchases support local independent artisans directly; check market timings in Araku town.',
    mapsDirectionsUrl: makeDirUrl('Araku Tribal Museum, Araku Valley, Andhra Pradesh'),
    image: MEDIA_ASSETS.roomInterior.src,
    imageAlt: 'Warm natural timber and woven handcrafted textures inspired by hill craftsmanship',
  },
  {
    id: 'family-sightseeing',
    title: 'Family Sightseeing',
    providerType: 'Independent Local Attraction / Region Experience',
    location: 'Padmapuram Gardens, Museums & Accessible Viewpoints',
    approxTravelTime: 'Approx. 14 min walking to 20 min by vehicle',
    description:
      'Gentle, multi-generational outings combining landscaped botanical gardens, easy viewpoint pull-offs, and child-friendly museum exhibits.',
    visitorNotice:
      'Confirm garden toy-train availability on the day of your visit and keep children supervised near walkways.',
    mapsDirectionsUrl: makeDirUrl('Padmapuram Gardens, Araku Valley, Andhra Pradesh'),
    image: MEDIA_ASSETS.heroVilla.src,
    imageAlt: 'Family-friendly manicured green garden lawns and hill pathways',
  },
  {
    id: 'scenic-drives',
    title: 'Scenic Drives',
    providerType: 'Independent Local Attraction / Region Experience',
    location: 'Araku – Visakhapatnam Road & Ananthagiri Ghat Corridor',
    approxTravelTime: 'Direct access from resort entrance on Araku–Visakhapatnam Rd',
    description:
      'Enjoy winding mountain highways lined with tall shade trees, coffee slopes, and panoramic ghat bends connecting Kantabamsuguda to Ananthagiri and Borra.',
    visitorNotice:
      'Drive cautiously around hairpin bends, fog patches, and local wildlife crossings; avoid night driving in heavy mist.',
    mapsDirectionsUrl: makeDirUrl('Ananthagiri Hills, Andhra Pradesh'),
    image: MEDIA_ASSETS.coffeeValley.src,
    imageAlt: 'Winding rural hill roads passing through emerald coffee terraces',
  },
  {
    id: 'nature-walks-permitted-areas',
    title: 'Nature Walks in Permitted Areas',
    providerType: 'Resort Stay & On-Site Hospitality',
    location: 'Resort Surroundings & Designated Public Parks / Pinery',
    approxTravelTime: 'On-site & nearby public parks',
    description:
      'Take unhurried morning strolls through lush greenery around Kantabamsuguda, public botanical gardens, or the shaded Araku Pinery.',
    visitorNotice:
      'Stay strictly on marked public pathways and permitted areas; the resort does not operate guided wilderness trekking.',
    mapsDirectionsUrl: makeDirUrl('Padmapuram Gardens, Araku Valley, Andhra Pradesh'),
    image: MEDIA_ASSETS.heroVilla.src,
    imageAlt: 'Stone walking path curving through green resort gardens and ferns',
  },
  {
    id: 'local-food-experiences',
    title: 'Local Food Experiences',
    providerType: 'Resort Stay & On-Site Hospitality',
    location: 'On-Site Resort Restaurant & Araku Town Eateries',
    approxTravelTime: 'On-site & nearby Araku town',
    description:
      'Enjoy convenient on-site meals at the resort restaurant alongside authentic regional flavours and fresh Araku filter coffee around town.',
    visitorNotice:
      'Confirm on-site restaurant service and breakfast charges directly with our front desk or via WhatsApp enquiry.',
    mapsDirectionsUrl: makeDirUrl('Araku Valley, Andhra Pradesh'),
    image: MEDIA_ASSETS.diningTerrace.src,
    imageAlt: 'Traditional South Indian breakfast and Araku coffee served on wooden table',
  },
  {
    id: 'sunrise-sunset-viewpoints',
    title: 'Sunrise & Sunset Viewpoints',
    providerType: 'Independent Local Attraction / Region Experience',
    location: 'Madagada Sunrise View Point & Araku Valley View Point',
    approxTravelTime: 'Approx. 16–20 min by vehicle',
    description:
      'Witness early morning cloud blankets illuminate at Madagada and quiet golden sunsets settle across the Eastern Ghats horizon.',
    visitorNotice:
      'Carry warm clothing, flashlights for pre-dawn arrival, and check visibility before ascending ridge roads.',
    mapsDirectionsUrl: makeDirUrl('Madagada Sunrise View Point, Araku, Andhra Pradesh'),
    image: MEDIA_ASSETS.coffeeValley.src,
    imageAlt: 'Warm sunrise glow breaking across misty Eastern Ghats hills',
  },
];
