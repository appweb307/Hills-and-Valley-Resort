import React from 'react';
import { Utensils, Coffee, Clock, Mail } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { HOTEL_INFO, MEDIA_ASSETS, buildWhatsAppBookingUrl } from '../config/siteConfig';

export function RestaurantPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Restaurant & Dining', path: '/restaurant' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <SeoHead
        title="Restaurant & Dining | Hills and Valley Resorts – Jungle Villa"
        description="Explore on-site restaurant service, room service, and breakfast information at Hills and Valley Resorts – Jungle Villa in Kantabamsuguda, Araku Valley."
        path="/restaurant"
        breadcrumbs={breadcrumbs}
      />
      <Breadcrumbs items={breadcrumbs} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
          <p className="text-xs font-medium text-[#246350]">On-Site Restaurant &amp; Room Service</p>
          <h1 className="text-3xl sm:text-4xl font-serif text-[#18221D]">
            Convenient Resort Dining in Kantabamsuguda
          </h1>
          <p className="text-sm sm:text-base text-[#3B4B42] leading-relaxed">
            Whether you are preparing for an early morning departure to Madagada Sunrise View Point or returning after exploring Borra Caves and local waterfalls, Hills and Valley Resorts – Jungle Villa provides the convenience of an on-site restaurant and room service.
          </p>
          <p className="text-sm text-[#4D5D53] leading-relaxed">
            Per current property listings on Google Hotels, breakfast is available at an additional charge unless expressly included in a written stay confirmation. Menu selections, seasonal meal availability, and kitchen service hours are shared directly by our desk upon enquiry.
          </p>

          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href={buildWhatsAppBookingUrl({
                subject:
                  'Hello, I would like to enquire about restaurant dining, breakfast charges, and meal timings at Hills and Valley Resorts – Jungle Villa.',
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#128C7E] hover:bg-[#0E7266] text-white text-sm font-medium px-5 py-2.5 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Booking</span>
            </a>
            <a
              href={`mailto:${HOTEL_INFO.email}?subject=${encodeURIComponent(
                'Dining & Meal Enquiry – Hills and Valley Resorts'
              )}`}
              className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-[#D8D3C6] bg-white hover:bg-[#EFECE3] text-[#18221D] text-sm font-medium px-4 py-2.5 transition-colors"
            >
              <Mail className="w-4 h-4 text-[#1B4D3E]" aria-hidden="true" />
              <span>Email Dining Desk</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#E2DFD5] min-h-[300px]">
          <SafeImage
            src={MEDIA_ASSETS.diningTerrace.src}
            alt={MEDIA_ASSETS.diningTerrace.alt}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <section className="rounded-2xl bg-white border border-[#E2DFD5] p-6 space-y-2.5">
          <Coffee className="w-5 h-5 text-[#1B4D3E]" aria-hidden="true" />
          <h2 className="text-lg font-serif text-[#18221D]">Breakfast Information</h2>
          <p className="text-xs sm:text-sm text-[#3B4B42] leading-relaxed">
            Breakfast is available at an additional charge (listed on Google Hotels). Guests planning early sightseeing can coordinate breakfast timing with the front desk a day in advance.
          </p>
        </section>

        <section className="rounded-2xl bg-white border border-[#E2DFD5] p-6 space-y-2.5">
          <Utensils className="w-5 h-5 text-[#1B4D3E]" aria-hidden="true" />
          <h2 className="text-lg font-serif text-[#18221D]">Lunch, Dinner &amp; Group Enquiries</h2>
          <p className="text-xs sm:text-sm text-[#3B4B42] leading-relaxed">
            Because seasonal kitchen schedules and dish availability in Araku depend on occupancy and fresh local sourcing, please confirm lunch, dinner, or group meal preferences directly via WhatsApp Booking.
          </p>
        </section>

        <section className="rounded-2xl bg-white border border-[#E2DFD5] p-6 space-y-2.5">
          <Clock className="w-5 h-5 text-[#1B4D3E]" aria-hidden="true" />
          <h2 className="text-lg font-serif text-[#18221D]">Room Service</h2>
          <p className="text-xs sm:text-sm text-[#3B4B42] leading-relaxed">
            Room service is listed among property amenities for guests preferring quiet in-room dining. Confirm daily room-service hours with the 24-hour front desk upon check-in.
          </p>
        </section>
      </div>
    </div>
  );
}
