import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Navigation, Footprints, Car, Info, MapPin } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import {
  TOURIST_DESTINATIONS,
  TRAVEL_TIME_DISCLAIMER,
  type DestinationCategory,
} from '../config/destinationsConfig';

const FILTER_OPTIONS: ('All' | DestinationCategory)[] = [
  'All',
  'Culture & Heritage',
  'Gardens & Nature',
  'Waterfalls',
  'Viewpoints & Valleys',
  'Caves & Geology',
];

export function NearbyPlacesPage() {
  const [filter, setFilter] = useState<'All' | DestinationCategory>('All');
  const [activeMapSlug, setActiveMapSlug] = useState<string>(TOURIST_DESTINATIONS[0].slug);

  const filtered =
    filter === 'All'
      ? TOURIST_DESTINATIONS
      : TOURIST_DESTINATIONS.filter((d) => d.category === filter);

  const activePlace =
    TOURIST_DESTINATIONS.find((d) => d.slug === activeMapSlug) || TOURIST_DESTINATIONS[0];

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Nearby Tourist Places', path: '/nearby-places' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <SeoHead
        title="Nearby Tourist Places in Araku | Hills and Valley Resorts – Jungle Villa"
        description="Complete Araku tourism guide to 15 nearby destinations from Hills and Valley Resorts – Jungle Villa, including Tribal Museum, Padmapuram Gardens, Chaparai, Borra Caves, and Katiki Waterfalls."
        path="/nearby-places"
        breadcrumbs={breadcrumbs}
      />
      <Breadcrumbs items={breadcrumbs} />

      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-medium text-[#246350]">Starting Point: Kantabamsuguda, Araku</p>
        <h1 className="text-3xl sm:text-4xl font-serif text-[#18221D]">
          15 Nearby Tourist Places Around Araku Valley
        </h1>
        <p className="text-sm sm:text-base text-[#3B4B42] leading-relaxed">
          Explore waterfalls, sunrise ridges, coffee heritage, limestone caves, and tribal culture accessible from Hills and Valley Resorts – Jungle Villa.
        </p>
      </div>

      {/* Disclaimer */}
      <div className="mt-6 rounded-2xl border border-[#C6D6CC] bg-[#F2F6F3] p-4 sm:p-5 flex items-start gap-3">
        <Info className="w-5 h-5 text-[#1B4D3E] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs sm:text-sm text-[#2D3E34] leading-relaxed">
          {TRAVEL_TIME_DISCLAIMER}
        </p>
      </div>

      {/* Interactive Destination Map Explorer */}
      <section
        aria-label="Interactive tourist attractions map"
        className="mt-8 rounded-2xl bg-white border border-[#E2DFD5] p-5 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6"
      >
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <h2 className="text-xl font-serif text-[#18221D]">
              Interactive Attraction Map Explorer
            </h2>
            <p className="text-xs text-[#4D5D53]">
              Select any destination below to preview its Google Maps location and launch turn-by-turn directions starting from Hills and Valley Resorts – Jungle Villa.
            </p>
          </div>

          <div className="max-h-72 overflow-y-auto divide-y divide-[#EFECE3] border border-[#E2DFD5] rounded-xl">
            {TOURIST_DESTINATIONS.map((dest) => {
              const isSelected = dest.slug === activePlace.slug;
              return (
                <button
                  key={dest.slug}
                  type="button"
                  onClick={() => setActiveMapSlug(dest.slug)}
                  className={`w-full text-left px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#173A2B] text-white'
                      : 'bg-white hover:bg-[#FAF8F3] text-[#18221D]'
                  }`}
                >
                  <span className="font-medium truncate">{dest.name}</span>
                  <span
                    className={`shrink-0 tabular-nums ${
                      isSelected ? 'text-[#DCE5DF]' : 'text-[#526258]'
                    }`}
                  >
                    {dest.travelTimeEstimate}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={activePlace.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#1B4D3E] hover:bg-[#143A2E] text-white text-xs font-medium px-4 py-2.5 transition-colors"
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              <span>Directions to {activePlace.name}</span>
            </a>
            <Link
              to={`/nearby-places/${activePlace.slug}`}
              className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-[#D8D3C6] hover:bg-[#FAF8F3] text-xs font-medium text-[#18221D] px-4 py-2.5"
            >
              <span>Full Guide</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 flex flex-col space-y-2">
          <div className="rounded-xl overflow-hidden border border-[#E2DFD5] h-80 lg:h-full min-h-[320px] bg-[#EFECE3]">
            <iframe
              key={activePlace.slug}
              title={`Map preview for ${activePlace.name}`}
              src={activePlace.embedMapUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            />
          </div>
          <p className="text-[11px] text-[#526258] flex items-center gap-1.5 tabular-nums">
            <MapPin className="w-3.5 h-3.5 text-[#1B4D3E]" aria-hidden="true" />
            <span>
              Viewing: {activePlace.name} ({activePlace.travelTimeEstimate} · {activePlace.travelMode})
            </span>
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="mt-10 flex flex-wrap gap-1.5 p-1.5 bg-[#EFECE3] rounded-xl w-fit">
        {FILTER_OPTIONS.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => setFilter(opt)}
            className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              filter === opt
                ? 'bg-white text-[#173A2B] shadow-xs'
                : 'text-[#4D5D53] hover:text-[#18221D]'
            }`}
          >
            {opt}
          </button>
        ))}
      </div>

      {/* Destination Cards Grid */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((dest) => (
          <article
            key={dest.slug}
            className="rounded-2xl bg-white border border-[#E2DFD5] overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[4/3] overflow-hidden">
                <SafeImage
                  src={dest.image}
                  alt={dest.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs text-[#4D5D53] tabular-nums">
                  <span>{dest.category}</span>
                  <span className="inline-flex items-center gap-1 font-medium text-[#173A2B]">
                    {dest.travelMode === 'Walking' ? (
                      <Footprints className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Car className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    {dest.travelTimeEstimate}
                  </span>
                </div>
                <h2 className="text-xl font-serif text-[#18221D]">
                  <Link to={`/nearby-places/${dest.slug}`} className="hover:text-[#1B4D3E]">
                    {dest.name}
                  </Link>
                </h2>
                <p className="text-xs sm:text-sm text-[#3B4B42] leading-relaxed">{dest.summary}</p>
              </div>
            </div>

            <div className="px-5 pb-5 pt-3 border-t border-[#EFECE3] flex items-center justify-between gap-2">
              <Link
                to={`/nearby-places/${dest.slug}`}
                className="min-h-[40px] inline-flex items-center text-xs font-medium text-[#1B4D3E] hover:underline"
              >
                Read Visitor Guide
              </Link>
              <a
                href={dest.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl bg-[#FAF8F3] border border-[#D8D3C6] hover:bg-[#EFECE3] text-xs font-medium text-[#18221D] px-3 py-2"
              >
                <Navigation className="w-3.5 h-3.5 text-[#1B4D3E]" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
