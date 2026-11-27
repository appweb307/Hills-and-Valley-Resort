import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { MEDIA_ASSETS, buildWhatsAppBookingUrl } from '../config/siteConfig';

const GUIDE_SECTIONS = [
  {
    id: 'environment',
    title: '01. Natural Environment & Climate',
    body: 'Tucked high within the Eastern Ghats of Andhra Pradesh, Araku Valley offers markedly cooler air and lush forest ridges compared to the coastal plains of Visakhapatnam. Winter months bring crisp dawn mist and clear valley horizons, the monsoon transforms roadside slopes into emerald cascades, and summer evenings remain comfortably breezy.',
  },
  {
    id: 'coffee',
    title: '02. Shade-Grown Coffee Plantations',
    body: 'Araku is celebrated across India for organic, shade-grown Arabica coffee cultivated beneath silver oak canopies and wild pepper vines. Visiting the Araku Coffee Museum (approx. 19 minutes by vehicle from the resort) introduces guests to local harvesting traditions, gentle roasting profiles, and fresh regional brews.',
  },
  {
    id: 'culture',
    title: '03. Local Culture & Tribal Heritage',
    body: 'Indigenous communities of the Eastern Ghats preserve rich traditions in music, handloom weaving, terracotta, and sustainable hill farming. Just an approximate 14-minute walk from Kantabamsuguda, the Tribal Museum Araku offers respectful, well-curated context on local history, ornaments, and craftsmanship, alongside cultural initiatives such as Giri Grama Darshini.',
  },
  {
    id: 'routes',
    title: '04. Scenic Mountain Routes',
    body: 'Reaching Araku is one of the highlights of the journey. Road travellers climb winding ghat bends framed by dense forest and high vantage points like Galikonda and Ananthagiri, while train travellers pass through mountain tunnels and stone viaducts carved into the Eastern Ghats.',
  },
  {
    id: 'sightseeing',
    title: '05. Popular Sightseeing Locations',
    body: 'Key town-area attractions—including Tribal Museum Araku, Padmapuram Gardens, Araku Pinery, Coffee Museum, and Araku Valley View Point—sit within short walking or driving reach of Hills and Valley Resorts – Jungle Villa, making unhurried half-day itineraries easy even for elderly travellers and young children.',
  },
  {
    id: 'waterfalls',
    title: '06. Nearby Waterfalls & Cascades',
    body: 'Within a wider half-day radius lie Chaparai Water Cascade (approx. 17 min), Rana Jilleda Waterfalls (approx. 17 min), Katiki Waterfalls (approx. 45 min), Ananthagiri Waterfalls (approx. 53 min), and Thatiguda Waterfall (approx. 53 min). Always check seasonal flow, wear non-slip shoes, and return before dusk.',
  },
  {
    id: 'family',
    title: '07. Family Tourism in Araku',
    body: 'Families appreciate Araku’s calm pace: morning botanical walks at Padmapuram Gardens, cultural storytelling at the Tribal Museum, gentle viewpoint stops, and comfortable evenings back at a child-friendly resort with free parking and on-site dining.',
  },
  {
    id: 'food',
    title: '08. Local Food Experiences',
    body: 'Along with on-site restaurant dining at the resort, visitors travelling through Araku encounter comforting South Indian breakfasts, freshly roasted highland coffee, regional bamboo-cooked specialties at local eateries, and seasonal fresh produce from hill markets.',
  },
];

export function TravelGuidePage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Araku Travel Guide', path: '/araku-travel-guide' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <SeoHead
        title="Araku Valley Travel Guide | Hills and Valley Resorts – Jungle Villa"
        description="Complete Araku Valley travel guide covering coffee plantations, tribal heritage, mountain routes, waterfalls, family sightseeing, and suggested day plans from Kantabamsuguda."
        path="/araku-travel-guide"
        breadcrumbs={breadcrumbs}
      />
      <Breadcrumbs items={breadcrumbs} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
          <p className="text-xs font-medium text-[#246350]">Eastern Ghats, Andhra Pradesh</p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#18221D] leading-tight">
            Complete Travel Guide to Araku Valley
          </h1>
          <p className="text-sm sm:text-base text-[#3B4B42] leading-relaxed">
            Whether you are visiting Araku for the first time or returning to slow down among its misty coffee hills, this guide helps you plan thoughtful days from your base at Hills and Valley Resorts – Jungle Villa in Kantabamsuguda.
          </p>
        </div>

        <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#E2DFD5] min-h-[280px]">
          <SafeImage
            src={MEDIA_ASSETS.coffeeValley.src}
            alt={MEDIA_ASSETS.coffeeValley.alt}
            loading="eager"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* 8 Editorial Sections */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        {GUIDE_SECTIONS.map((sec) => (
          <section
            key={sec.id}
            className="rounded-2xl bg-white border border-[#E2DFD5] p-6 space-y-2.5"
          >
            <h2 className="text-xl font-serif text-[#18221D]">{sec.title}</h2>
            <p className="text-sm text-[#3B4B42] leading-relaxed">{sec.body}</p>
          </section>
        ))}
      </div>

      {/* Suggested Sightseeing Arrangements */}
      <section className="mt-12 rounded-2xl bg-[#EFECE3]/80 border border-[#E2DFD5] p-6 md:p-8 space-y-6">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-medium text-[#246350]">Practical Planning</p>
          <h2 className="text-2xl sm:text-3xl font-serif text-[#18221D]">
            Suggested Sightseeing Arrangements
          </h2>
          <p className="text-xs sm:text-sm text-[#4D5D53]">
            Grouped by proximity from Kantabamsuguda so families spend more time enjoying scenery and less time backtracking. All travel times remain approximate reference estimates.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="rounded-xl bg-white border border-[#E2DFD5] p-5 space-y-2">
            <h3 className="text-base font-serif text-[#18221D]">Day 1 · Town &amp; Heritage Circuit</h3>
            <p className="text-xs text-[#3B4B42] leading-relaxed">
              Morning walk to Tribal Museum Araku (~14 min walk), followed by Coffee Museum (~19 min), Padmapuram Gardens (~20 min), and sunset at Araku Valley View Point (~16 min).
            </p>
          </div>
          <div className="rounded-xl bg-white border border-[#E2DFD5] p-5 space-y-2">
            <h3 className="text-base font-serif text-[#18221D]">Day 2 · Sunrise, Pinery &amp; Cascades</h3>
            <p className="text-xs text-[#3B4B42] leading-relaxed">
              Early dawn visit to Madagada Sunrise View Point (~20 min), serene stroll at Araku Pinery (~11 min), and afternoon at Chaparai Water Cascade (~17 min) or Rana Jilleda Waterfalls (~17 min).
            </p>
          </div>
          <div className="rounded-xl bg-white border border-[#E2DFD5] p-5 space-y-2">
            <h3 className="text-base font-serif text-[#18221D]">Day 3 · Ananthagiri &amp; Borra Caves</h3>
            <p className="text-xs text-[#3B4B42] leading-relaxed">
              Half-day excursion along the ghat highway covering Galikonda View Point (~30 min), Borra Caves (~1 hr 10 min), Katiki Waterfalls (~45 min), and Ananthagiri / Thatiguda Waterfalls (~53 min).
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <Link
            to="/nearby-places"
            className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#1B4D3E] hover:bg-[#143A2E] text-white text-sm font-medium px-5 py-2.5 transition-colors"
          >
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span>Explore All 15 Destination Guides</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <a
            href={buildWhatsAppBookingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#128C7E] hover:bg-[#0E7266] text-white text-sm font-medium px-5 py-2.5 transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" />
            <span>WhatsApp Booking</span>
          </a>
        </div>
      </section>
    </div>
  );
}
