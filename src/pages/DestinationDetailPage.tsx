import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Navigation, Footprints, Car, Info } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { TOURIST_DESTINATIONS, TRAVEL_TIME_DISCLAIMER } from '../config/destinationsConfig';
import { buildWhatsAppBookingUrl } from '../config/siteConfig';

export function DestinationDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const dest = TOURIST_DESTINATIONS.find((d) => d.slug === slug);

  if (!dest) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
        <SeoHead
          title="Destination Not Found | Hills and Valley Resorts – Jungle Villa"
          description="The requested Araku tourist destination guide was not found."
          path={`/nearby-places/${slug || ''}`}
          noindex
        />
        <h1 className="text-3xl font-serif text-[#18221D]">Destination Guide Not Found</h1>
        <Link
          to="/nearby-places"
          className="inline-flex items-center gap-2 rounded-xl bg-[#1B4D3E] text-white text-sm font-medium px-5 py-2.5"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>View All 15 Nearby Destinations</span>
        </Link>
      </div>
    );
  }

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Nearby Places', path: '/nearby-places' },
    { name: dest.name, path: `/nearby-places/${dest.slug}` },
  ];

  const attractionSchema = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name: dest.name,
    description: dest.summary,
    isAccessibleForFree: true,
    address: {
      '@type': 'PostalAddress',
      addressLocality: dest.locationLabel,
      addressRegion: 'Andhra Pradesh',
      addressCountry: 'IN',
    },
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <SeoHead
        title={`${dest.name} Travel Guide | Near Hills and Valley Resorts, Araku`}
        description={dest.summary}
        path={`/nearby-places/${dest.slug}`}
        breadcrumbs={breadcrumbs}
        extraSchemas={[attractionSchema]}
      />
      <Breadcrumbs items={breadcrumbs} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <div className="aspect-[16/10] rounded-2xl overflow-hidden border border-[#E2DFD5]">
            <SafeImage
              src={dest.image}
              alt={dest.imageAlt}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#4D5D53] tabular-nums">
              <span>{dest.category}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-medium text-[#173A2B]">
                {dest.travelMode === 'Walking' ? (
                  <Footprints className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Car className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                {dest.travelTimeEstimate} ({dest.travelMode})
              </span>
              <span aria-hidden="true">·</span>
              <span>{dest.locationLabel}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-serif text-[#18221D]">{dest.name}</h1>
            <p className="text-sm sm:text-base text-[#3B4B42] leading-relaxed">{dest.story}</p>
          </div>

          <section className="rounded-2xl bg-white border border-[#E2DFD5] p-6 space-y-2">
            <h2 className="text-lg font-serif text-[#18221D]">Visitor Planning Information</h2>
            <p className="text-sm text-[#3B4B42] leading-relaxed">{dest.visitorInfo}</p>
          </section>

          <div className="rounded-2xl border border-[#C6D6CC] bg-[#F2F6F3] p-4 flex items-start gap-3">
            <Info className="w-5 h-5 text-[#1B4D3E] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs text-[#2D3E34] leading-relaxed">{TRAVEL_TIME_DISCLAIMER}</p>
          </div>
        </div>

        <aside className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl bg-white border border-[#E2DFD5] p-5 space-y-4">
            <h2 className="text-lg font-serif text-[#18221D]">
              Route from Hills and Valley Resorts – Jungle Villa
            </h2>
            <div className="rounded-xl overflow-hidden border border-[#E2DFD5] h-64">
              <iframe
                title={`Google Map for ${dest.name}`}
                src={dest.embedMapUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>
            <a
              href={dest.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B4D3E] hover:bg-[#143A2E] text-white text-sm font-medium px-5 py-2.5 transition-colors"
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              <span>Get Directions on Google Maps</span>
            </a>
          </div>

          <div className="rounded-2xl bg-[#173A2B] text-white p-6 space-y-3">
            <h2 className="text-xl font-serif">Stay Minutes Away in Kantabamsuguda</h2>
            <p className="text-xs sm:text-sm text-[#DCE5DF] leading-relaxed">
              Base your Araku Valley itinerary at Hills and Valley Resorts – Jungle Villa and explore {dest.name} with ease.
            </p>
            <a
              href={buildWhatsAppBookingUrl({
                specialRequirements: `Planning to visit ${dest.name} during stay`,
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#128C7E] hover:bg-[#0E7266] text-white text-sm font-medium px-5 py-2.5 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Booking</span>
            </a>
          </div>
        </aside>
      </div>
    </div>
  );
}
