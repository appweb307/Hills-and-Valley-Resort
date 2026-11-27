import React from 'react';
import { ShieldAlert, Navigation, MapPin } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { ARAKU_ACTIVITIES } from '../config/activitiesConfig';
import { TRAVEL_TIME_DISCLAIMER } from '../config/destinationsConfig';

export function ActivitiesPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Activities & Experiences', path: '/activities' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <SeoHead
        title="Araku Valley Activities & Experiences | Hills and Valley Resorts"
        description="Discover 12 Araku Valley sightseeing, mountain viewpoint, waterfall, coffee plantation, and cultural experiences near Hills and Valley Resorts – Jungle Villa."
        path="/activities"
        breadcrumbs={breadcrumbs}
      />
      <Breadcrumbs items={breadcrumbs} />

      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-medium text-[#246350]">Araku Region Experiences</p>
        <h1 className="text-3xl sm:text-4xl font-serif text-[#18221D]">
          Activities &amp; Regional Experiences
        </h1>
        <p className="text-sm sm:text-base text-[#3B4B42] leading-relaxed">
          From peaceful morning walks in permitted green areas to visiting mist-covered viewpoints, waterfalls, and indigenous museums across the Eastern Ghats, explore everything the Araku region offers around Kantabamsuguda.
        </p>
      </div>

      {/* Clear Distinction & Outdoor Safety Notice */}
      <div className="mt-6 rounded-2xl border border-[#D8D3C6] bg-white p-5 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-[#B67B2E] shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-xs sm:text-sm text-[#3B4B42] space-y-1.5 leading-relaxed">
          <p className="font-semibold text-[#18221D]">
            Important Guidance on Independent Attractions &amp; Outdoor Safety
          </p>
          <p>
            Public viewpoints, waterfalls, museums, and coffee parks listed below are independent local attractions in the Araku region. Hills and Valley Resorts – Jungle Villa provides accommodation and on-site hospitality and does not operate guided adventure trekking, campfires, or external tour packages unless expressly confirmed in writing.
          </p>
          <p className="text-xs text-[#526258]">{TRAVEL_TIME_DISCLAIMER}</p>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {ARAKU_ACTIVITIES.map((act, idx) => (
          <article
            key={act.id}
            className="rounded-2xl bg-white border border-[#E2DFD5] overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[4/3] overflow-hidden">
                <SafeImage
                  src={act.image}
                  alt={act.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 space-y-2.5">
                <p className="text-[11px] font-medium text-[#246350] tabular-nums">
                  {String(idx + 1).padStart(2, '0')} · {act.providerType}
                </p>
                <h2 className="text-xl font-serif text-[#18221D]">{act.title}</h2>
                <p className="text-xs text-[#3B4B42] leading-relaxed">{act.description}</p>
                <div className="pt-2 space-y-1 text-xs text-[#4D5D53]">
                  <p className="flex items-start gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#1B4D3E] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{act.location}</span>
                  </p>
                  <p className="tabular-nums text-[#526258]">{act.approxTravelTime}</p>
                </div>
              </div>
            </div>

            <div className="px-5 pb-5 pt-3 border-t border-[#EFECE3] space-y-3">
              <p className="text-[11px] text-[#526258] leading-relaxed">
                <strong>Visitor Notice:</strong> {act.visitorNotice}
              </p>
              <a
                href={act.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[42px] inline-flex items-center gap-1.5 text-xs font-medium text-[#1B4D3E] hover:underline"
              >
                <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Google Maps Directions</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
