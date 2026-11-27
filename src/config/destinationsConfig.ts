import { HOTEL_INFO, MEDIA_ASSETS } from './siteConfig';

export type TravelMode = 'Walking' | 'Vehicle';
export type DestinationCategory =
  | 'Culture & Heritage'
  | 'Gardens & Nature'
  | 'Waterfalls'
  | 'Viewpoints & Valleys'
  | 'Caves & Geology';

export interface TouristDestination {
  slug: string;
  name: string;
  travelTimeEstimate: string;
  travelMode: TravelMode;
  category: DestinationCategory;
  locationLabel: string;
  summary: string;
  story: string;
  visitorInfo: string;
  image: string;
  imageAlt: string;
  mapsQuery: string;
  directionsUrl: string;
  embedMapUrl: string;
}

function buildDirectionsUrl(destinationQuery: string): string {
  const origin = encodeURIComponent(HOTEL_INFO.mapsDirectionsOrigin);
  const dest = encodeURIComponent(destinationQuery);
  return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${dest}`;
}

function buildPlaceEmbedUrl(destinationQuery: string): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(destinationQuery)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
}

export const TRAVEL_TIME_DISCLAIMER =
  'All travel times shown are approximate reference estimates starting from Hills and Valley Resorts – Jungle Villa, Kantabamsuguda. Actual travel duration depends on traffic, ghat road conditions, weather, and mode of transport. Please verify live routes via Google Maps before departure.';

export const TOURIST_DESTINATIONS: TouristDestination[] = [
  {
    slug: 'tribal-museum-araku',
    name: 'Tribal Museum Araku',
    travelTimeEstimate: 'Approx. 14 min walking',
    travelMode: 'Walking',
    category: 'Culture & Heritage',
    locationLabel: 'Araku Valley Town, Andhra Pradesh',
    summary:
      'An evocative mud-and-timber cultural museum showcasing the living heritage, ornaments, tools, and handicrafts of Eastern Ghats tribal communities.',
    story:
      'Built largely with traditional clay and natural local materials, the Tribal Museum in Araku preserves the everyday artistry and customs of indigenous communities across the Eastern Ghats. Inside its sunlit galleries, life-sized dioramas depict agricultural cycles, traditional wedding ceremonies, music, and folk dances, alongside authentic silver ornaments, handwoven textiles, hunting implements, and terracotta craftwork.',
    visitorInfo:
      'Walking access from Kantabamsuguda makes this one of the easiest morning or late-afternoon visits. Confirm current museum entry timings and photography rules locally before visiting.',
    image: MEDIA_ASSETS.coffeeValley.src,
    imageAlt: 'Green valley landscape and traditional hillside setting near Tribal Museum Araku',
    mapsQuery: 'Araku Tribal Museum, Araku Valley, Andhra Pradesh',
    directionsUrl: buildDirectionsUrl('Araku Tribal Museum, Araku Valley, Andhra Pradesh'),
    embedMapUrl: buildPlaceEmbedUrl('Araku Tribal Museum, Araku Valley, Andhra Pradesh'),
  },
  {
    slug: 'padmapuram-gardens',
    name: 'Padmapuram Gardens',
    travelTimeEstimate: 'Approx. 20 min by vehicle',
    travelMode: 'Vehicle',
    category: 'Gardens & Nature',
    locationLabel: 'Padmapuram, Araku Valley',
    summary:
      'Botanical gardens featuring rare flowering plants, landscaped lawns, tree-top cottages, and a family-favourite garden toy train (subject to local operation).',
    story:
      'Originally established in 1942 during World War II to cultivate vegetables for troops, Padmapuram Gardens evolved into one of Araku Valley’s most cherished botanical parks. Today visitors stroll beneath shaded avenues lined with rose beds, ornamental orchids, and towering trees, with elevated tree-top huts and a charming garden toy train that delights families when in operation.',
    visitorInfo:
      'Popular with families and children. Check locally at the garden gate for current toy-train operating hours and seasonal flower blooms.',
    image: MEDIA_ASSETS.heroVilla.src,
    imageAlt: 'Lush green garden pathways and botanical greenery in Araku Valley',
    mapsQuery: 'Padmapuram Gardens, Araku Valley, Andhra Pradesh',
    directionsUrl: buildDirectionsUrl('Padmapuram Gardens, Araku Valley, Andhra Pradesh'),
    embedMapUrl: buildPlaceEmbedUrl('Padmapuram Gardens, Araku Valley, Andhra Pradesh'),
  },
  {
    slug: 'chaparai-water-cascade',
    name: 'Chaparai Water Cascade',
    travelTimeEstimate: 'Approx. 17 min by vehicle',
    travelMode: 'Vehicle',
    category: 'Waterfalls',
    locationLabel: 'Dumbriguda Mandal, Araku Region',
    summary:
      'A broad, smooth sheet of forest stream cascading across gently sloping granite rock beds surrounded by dense green hills.',
    story:
      'Unlike sheer vertical plunges, Chaparai—locally celebrated as Dumbriguda Water Cascade—glides in wide ribbons over dark, rounded rock ledges carved over centuries by forest streams. Surrounded by lush canopy and open picnic glades, the site captures the tranquil rhythm of Araku’s highland waterways.',
    visitorInfo:
      'Wet stone surfaces can become very slippery; wear sturdy non-slip footwear, follow local safety markings, and avoid deep channels during monsoon surges.',
    image: MEDIA_ASSETS.waterfallScenery.src,
    imageAlt: 'Natural mountain cascade flowing over dark boulders in the Araku forest',
    mapsQuery: 'Chaparai Water Cascade, Araku Valley, Andhra Pradesh',
    directionsUrl: buildDirectionsUrl('Chaparai Water Cascade, Araku Valley, Andhra Pradesh'),
    embedMapUrl: buildPlaceEmbedUrl('Chaparai Water Cascade, Araku Valley, Andhra Pradesh'),
  },
  {
    slug: 'araku-valley',
    name: 'Araku Valley',
    travelTimeEstimate: 'Approx. 17 min by vehicle',
    travelMode: 'Vehicle',
    category: 'Viewpoints & Valleys',
    locationLabel: 'Alluri Sitharama Raju District, Andhra Pradesh',
    summary:
      'The scenic heart of the Eastern Ghats hill station, famed for mist-draped ridges, shade-grown Arabica coffee estates, and cool highland breezes.',
    story:
      'Cradled high in the Eastern Ghats, Araku Valley blends emerald forested slopes with neat terraced coffee plantations shaded by silver oak and pepper vines. Early mornings bring drifting ribbons of valley mist, while clear afternoons reveal sweeping views of undulating ridges and vibrant rural markets.',
    visitorInfo:
      'Accessible year-round along the scenic ghat road from Visakhapatnam or via the historic railway route through tunnels and bridges.',
    image: MEDIA_ASSETS.coffeeValley.src,
    imageAlt: 'Panoramic misty hills and terraced green plantations of Araku Valley',
    mapsQuery: 'Araku Valley, Andhra Pradesh',
    directionsUrl: buildDirectionsUrl('Araku Valley, Andhra Pradesh'),
    embedMapUrl: buildPlaceEmbedUrl('Araku Valley, Andhra Pradesh'),
  },
  {
    slug: 'coffee-museum',
    name: 'Coffee Museum',
    travelTimeEstimate: 'Approx. 19 min by vehicle',
    travelMode: 'Vehicle',
    category: 'Culture & Heritage',
    locationLabel: 'Araku Valley, Andhra Pradesh',
    summary:
      'An aromatic stop dedicated to the story of Araku’s organic shade-grown coffee heritage, roasting craft, and tasting experiences.',
    story:
      'Araku Valley is internationally admired for its high-altitude, shade-grown Arabica coffee cultivated by indigenous farming communities. The Coffee Museum traces this journey from misty nursery saplings and cherry harvesting to careful roasting and brewing, inviting visitors to appreciate how climate and soil shape every cup.',
    visitorInfo:
      'Check current opening hours locally; a great paired stop with the nearby Tribal Museum or town market.',
    image: MEDIA_ASSETS.diningTerrace.src,
    imageAlt: 'Freshly brewed traditional Araku coffee overlooking green mountains',
    mapsQuery: 'Araku Coffee Museum, Araku Valley, Andhra Pradesh',
    directionsUrl: buildDirectionsUrl('Araku Coffee Museum, Araku Valley, Andhra Pradesh'),
    embedMapUrl: buildPlaceEmbedUrl('Araku Coffee Museum, Araku Valley, Andhra Pradesh'),
  },
  {
    slug: 'araku-pinery',
    name: 'Araku Pinery',
    travelTimeEstimate: 'Approx. 11 min by vehicle',
    travelMode: 'Vehicle',
    category: 'Gardens & Nature',
    locationLabel: 'Near Araku Valley, Andhra Pradesh',
    summary:
      'A serene grove of tall pine trees offering dappled sunlight, crisp forest air, and quiet photography frames close to the resort.',
    story:
      'Just a short drive from Kantabamsuguda, the Araku Pinery stands out with rows of slender pines rising above soft needle-strewn ground. As afternoon sunlight filters between the trunks, the grove offers a peaceful contrast to the broader valley vistas and is beloved by families and nature photographers.',
    visitorInfo:
      'Keep paths clean and respect local forestry boundaries. Morning and late afternoon light offer the best atmosphere.',
    image: MEDIA_ASSETS.heroVilla.src,
    imageAlt: 'Lush green pine and tropical forest canopy in the Araku hills',
    mapsQuery: 'Araku Pinery, Araku Valley, Andhra Pradesh',
    directionsUrl: buildDirectionsUrl('Araku Pinery, Araku Valley, Andhra Pradesh'),
    embedMapUrl: buildPlaceEmbedUrl('Araku Pinery, Araku Valley, Andhra Pradesh'),
  },
  {
    slug: 'galikonda-view-point',
    name: 'Galikonda View Point',
    travelTimeEstimate: 'Approx. 30 min by vehicle',
    travelMode: 'Vehicle',
    category: 'Viewpoints & Valleys',
    locationLabel: 'Araku – Visakhapatnam Ghat Road',
    summary:
      'One of the highest mountain vantage points in the Eastern Ghats, opening onto dramatic cloud-swept valleys and winding hillside roads.',
    story:
      'Perched high along the ghat highway connecting Visakhapatnam and Araku, Galikonda View Point rewards travellers with sweeping panoramas over layered mountain ridges, railway tracks winding across distant hills, and deep green valleys that catch passing clouds.',
    visitorInfo:
      'Parking along ghat shoulders can be busy on weekends; watch carefully for passing hill traffic and carry a light jacket in winter.',
    image: MEDIA_ASSETS.coffeeValley.src,
    imageAlt: 'High mountain valley panorama and drifting mist in the Eastern Ghats',
    mapsQuery: 'Galikonda View Point, Araku Valley, Andhra Pradesh',
    directionsUrl: buildDirectionsUrl('Galikonda View Point, Araku Valley, Andhra Pradesh'),
    embedMapUrl: buildPlaceEmbedUrl('Galikonda View Point, Araku Valley, Andhra Pradesh'),
  },
  {
    slug: 'madagada-sunrise-view-point',
    name: 'Madagada Sunrise View Point',
    travelTimeEstimate: 'Approx. 20 min by vehicle',
    travelMode: 'Vehicle',
    category: 'Viewpoints & Valleys',
    locationLabel: 'Madagada, Araku Region',
    summary:
      'A celebrated dawn lookout where low-lying valley clouds pool beneath rising golden sunlight over the hills.',
    story:
      'In the cool hours just before daybreak, travellers gather at Madagada to watch thick blankets of white mist settle across the valley floor like an inland sea. As the sun crests the Eastern Ghats horizon, warm amber light slowly reveals villages, coffee slopes, and tiered ridges below.',
    visitorInfo:
      'Best visited early at dawn; fog and cool winds are common, so carry warm layers and drive carefully on early-morning hill roads.',
    image: MEDIA_ASSETS.coffeeValley.src,
    imageAlt: 'Golden sunrise light over misty cloud-filled valleys in Araku',
    mapsQuery: 'Madagada Sunrise View Point, Araku, Andhra Pradesh',
    directionsUrl: buildDirectionsUrl('Madagada Sunrise View Point, Araku, Andhra Pradesh'),
    embedMapUrl: buildPlaceEmbedUrl('Madagada Sunrise View Point, Araku, Andhra Pradesh'),
  },
  {
    slug: 'rana-jilleda-waterfalls',
    name: 'Rana Jilleda Waterfalls',
    travelTimeEstimate: 'Approx. 17 min by vehicle',
    travelMode: 'Vehicle',
    category: 'Waterfalls',
    locationLabel: 'Paderu / Araku Route, Andhra Pradesh',
    summary:
      'A refreshing forest waterfall reached along scenic village trails, prized for its clear mountain stream and quiet green surroundings.',
    story:
      'Tucked away amidst fertile hillside slopes near Araku, Rana Jilleda Waterfalls offers a quieter, less crowded encounter with the region’s flowing streams. Surrounded by thick foliage and terraced fields, the cascade draws nature lovers looking for calm scenery away from busy highway stops.',
    visitorInfo:
      'Trail sections near water can be uneven or muddy after rain; check local weather conditions before setting out.',
    image: MEDIA_ASSETS.waterfallScenery.src,
    imageAlt: 'Clear forest stream waterfall framed by emerald greenery near Araku',
    mapsQuery: 'Rana Jilleda Waterfalls, Araku, Andhra Pradesh',
    directionsUrl: buildDirectionsUrl('Rana Jilleda Waterfalls, Araku, Andhra Pradesh'),
    embedMapUrl: buildPlaceEmbedUrl('Rana Jilleda Waterfalls, Araku, Andhra Pradesh'),
  },
  {
    slug: 'borra-caves',
    name: 'Borra Caves',
    travelTimeEstimate: 'Approx. 1 hr 10 min by vehicle',
    travelMode: 'Vehicle',
    category: 'Caves & Geology',
    locationLabel: 'Ananthagiri Hills, Andhra Pradesh',
    summary:
      'Spectacular karst limestone caverns carved by the Gosthani River over millions of years, showcasing dramatic stalactites and stalagmites.',
    story:
      'Set deep within the Ananthagiri hills of the Eastern Ghats, Borra Caves rank among India’s largest and most geologically remarkable natural limestone caverns. Formed by slightly acidic water percolating through karstic limestone alongside the Gosthani River, the cavernous chambers house towering stalactite and stalagmite formations illuminated against ancient rock ceilings.',
    visitorInfo:
      'Plan half a day for the round trip from Kantabamsuguda. Wear comfortable walking shoes for stone steps inside the caves.',
    image: MEDIA_ASSETS.waterfallScenery.src,
    imageAlt: 'Lush Ananthagiri forest landscape surrounding Borra Caves and Gosthani river region',
    mapsQuery: 'Borra Caves, Andhra Pradesh',
    directionsUrl: buildDirectionsUrl('Borra Caves, Andhra Pradesh'),
    embedMapUrl: buildPlaceEmbedUrl('Borra Caves, Andhra Pradesh'),
  },
  {
    slug: 'katiki-waterfalls',
    name: 'Katiki Waterfalls',
    travelTimeEstimate: 'Approx. 45 min by vehicle',
    travelMode: 'Vehicle',
    category: 'Waterfalls',
    locationLabel: 'Near Borra Caves, Ananthagiri Region',
    summary:
      'A dramatic forest waterfall fed by the Gosthani River, typically approached via rugged local terrain and short scenic walking paths.',
    story:
      'Originating from the Gosthani River near the Borra Caves massif, Katiki Waterfalls plunges down steep wooded cliffs into a cool rock pool framed by bamboo and tropical forest. Reaching the falls is an excursion in itself, often paired with local jeep transfers along unpaved forest tracks and a short trek.',
    visitorInfo:
      'Local jeep transport and trail walking may be required depending on road access; carry water, grip footwear, and verify daylight return time.',
    image: MEDIA_ASSETS.waterfallScenery.src,
    imageAlt: 'Cascading mountain waterfall surrounded by dense green Eastern Ghats forest',
    mapsQuery: 'Katiki Waterfalls, Andhra Pradesh',
    directionsUrl: buildDirectionsUrl('Katiki Waterfalls, Andhra Pradesh'),
    embedMapUrl: buildPlaceEmbedUrl('Katiki Waterfalls, Andhra Pradesh'),
  },
  {
    slug: 'ananthagiri-waterfalls',
    name: 'Ananthagiri Waterfalls',
    travelTimeEstimate: 'Approx. 53 min by vehicle',
    travelMode: 'Vehicle',
    category: 'Waterfalls',
    locationLabel: 'Ananthagiri Hills, Andhra Pradesh',
    summary:
      'A serene cascade nestled amidst Ananthagiri’s forested hills and coffee estates along the scenic Visakhapatnam–Araku corridor.',
    story:
      'Known for cooler hill breezes and lush forest cover, the Ananthagiri hills shelter a series of natural streams that gather momentum over rocky ledges. Ananthagiri Waterfalls offers visitors a calm stop surrounded by dense greenery and coffee-shaded slopes en route between Borra Caves and Araku.',
    visitorInfo:
      'Water flow is strongest post-monsoon and through early winter. Follow local safety advice near wet rocks.',
    image: MEDIA_ASSETS.waterfallScenery.src,
    imageAlt: 'Forest waterfall flowing over mossy rocks in the Ananthagiri hill range',
    mapsQuery: 'Ananthagiri Waterfalls, Andhra Pradesh',
    directionsUrl: buildDirectionsUrl('Ananthagiri Waterfalls, Andhra Pradesh'),
    embedMapUrl: buildPlaceEmbedUrl('Ananthagiri Waterfalls, Andhra Pradesh'),
  },
  {
    slug: 'thatiguda-waterfall',
    name: 'Thatiguda Waterfall',
    travelTimeEstimate: 'Approx. 53 min by vehicle',
    travelMode: 'Vehicle',
    category: 'Waterfalls',
    locationLabel: 'Ananthagiri – Araku Corridor, Andhra Pradesh',
    summary:
      'A picturesque, accessible waterfall nestled in green hill country, ideal for unhurried nature breaks along the Ananthagiri route.',
    story:
      'Framed by emerald foliage and rocky stream beds in the Ananthagiri belt, Thatiguda Waterfall rewards travellers taking the scenic hill road with soothing water sounds and verdant valley backdrops. It pairs naturally with visits to nearby Ananthagiri viewpoints and coffee stalls.',
    visitorInfo:
      'Check seasonal flow locally and avoid entering swift currents during heavy rains.',
    image: MEDIA_ASSETS.waterfallScenery.src,
    imageAlt: 'Scenic waterfall in lush green hills along the Ananthagiri-Araku route',
    mapsQuery: 'Thatiguda Waterfall, Andhra Pradesh',
    directionsUrl: buildDirectionsUrl('Thatiguda Waterfall, Andhra Pradesh'),
    embedMapUrl: buildPlaceEmbedUrl('Thatiguda Waterfall, Andhra Pradesh'),
  },
  {
    slug: 'araku-valley-view-point',
    name: 'Araku Valley View Point',
    travelTimeEstimate: 'Approx. 16 min by vehicle',
    travelMode: 'Vehicle',
    category: 'Viewpoints & Valleys',
    locationLabel: 'Araku Valley, Andhra Pradesh',
    summary:
      'An open ridge lookout offering wide views over valley farmlands, winding mountain passes, and distant Eastern Ghats peaks.',
    story:
      'Set conveniently close to Araku town and Kantabamsuguda, the Araku Valley View Point gives guests an immediate perspective of the valley basin’s scale. Morning mists lift slowly across emerald slopes while late afternoons bathe the ridges in warm golden light.',
    visitorInfo:
      'Easy short drive for sunrise or golden-hour sightseeing; suitable for families and elderly travellers.',
    image: MEDIA_ASSETS.coffeeValley.src,
    imageAlt: 'Wide panoramic view of Araku Valley green ridges and morning mist',
    mapsQuery: 'Araku Valley View Point, Andhra Pradesh',
    directionsUrl: buildDirectionsUrl('Araku Valley View Point, Andhra Pradesh'),
    embedMapUrl: buildPlaceEmbedUrl('Araku Valley View Point, Andhra Pradesh'),
  },
  {
    slug: 'giri-grama-darshini',
    name: 'Giri Grama Darshini',
    travelTimeEstimate: 'Approx. 17 min by vehicle',
    travelMode: 'Vehicle',
    category: 'Culture & Heritage',
    locationLabel: 'Araku Valley Region, Andhra Pradesh',
    summary:
      'An independent local eco-tourism and cultural village experience offering glimpses of rural traditions and regional handicrafts where open.',
    story:
      'Conceived as a community-centred showcase of rural hill life in the Araku region, Giri Grama Darshini introduces visitors to traditional village architecture, local craft practices, and indigenous heritage when open to visitors.',
    visitorInfo:
      'As an independent local attraction, operating hours and seasonal activities vary—confirm current access status locally before travelling.',
    image: MEDIA_ASSETS.coffeeValley.src,
    imageAlt: 'Traditional rural village homes surrounded by coffee hills in Araku Valley',
    mapsQuery: 'Giri Grama Darshini, Araku Valley, Andhra Pradesh',
    directionsUrl: buildDirectionsUrl('Giri Grama Darshini, Araku Valley, Andhra Pradesh'),
    embedMapUrl: buildPlaceEmbedUrl('Giri Grama Darshini, Araku Valley, Andhra Pradesh'),
  },
];
