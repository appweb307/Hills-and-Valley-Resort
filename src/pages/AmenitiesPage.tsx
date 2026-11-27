import React from 'react';
import { Info } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { AMENITIES_CATEGORIES } from '../config/amenitiesConfig';
import { buildWhatsAppBookingUrl } from '../config/siteConfig';

export function AmenitiesPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Amenities & Facilities', path: '/amenities' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <SeoHead
        title="Resort Amenities & Facilities | Hills and Valley Resorts – Jungle Villa"
        description="Explore verified Google Hotels amenities at Hills and Valley Resorts – Jungle Villa: Free Wi-Fi, Free Parking, Restaurant, Room Service, 24-hour Front Desk, Meeting Rooms, and Child-Friendly Facilities."
        path="/amenities"
        breadcrumbs={breadcrumbs}
      />
      <Breadcrumbs items={breadcrumbs} />

      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-medium text-[#246350]">Property Facilities Directory</p>
        <h1 className="text-3xl sm:text-4xl font-serif text-[#18221D]">
          Resort Amenities &amp; Guest Services
        </h1>
        <p className="text-sm sm:text-base text-[#3B4B42] leading-relaxed">
          Below is the organized overview of property amenities based on current Google Hotels listings for Hills and Valley Resorts – Jungle Villa in Kantabamsuguda.
        </p>
      </div>

      <div className="mt-6 rounded-2xl border border-[#C6D6CC] bg-[#F2F6F3] p-4 sm:p-5 flex items-start gap-3">
        <Info className="w-5 h-5 text-[#1B4D3E] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs sm:text-sm text-[#2D3E34] leading-relaxed">
          Items marked for select rooms—including air conditioning, refrigerator, minibar, and coffee maker—vary by room category. Please confirm specific in-room amenities and breakfast inclusions with our reservation desk via WhatsApp Booking prior to arrival.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        {AMENITIES_CATEGORIES.map((category, index) => (
          <section
            key={category.id}
            className="rounded-2xl bg-white border border-[#E2DFD5] p-6 space-y-4"
          >
            <div className="pb-3 border-b border-[#EFECE3]">
              <p className="text-xs font-medium text-[#246350] tabular-nums">
                {String(index + 1).padStart(2, '0')}. Category
              </p>
              <h2 className="text-xl font-serif text-[#18221D] mt-0.5">{category.title}</h2>
              <p className="text-xs text-[#4D5D53] mt-1">{category.summary}</p>
            </div>

            <ul className="space-y-4">
              {category.items.map((item) => (
                <li key={item.name} className="space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm font-semibold text-[#18221D]">{item.name}</h3>
                    <span className="text-[11px] text-[#526258]">{item.verificationNote}</span>
                  </div>
                  <p className="text-xs text-[#3B4B42] leading-relaxed">{item.detail}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-12 rounded-2xl bg-[#173A2B] text-white p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="space-y-1.5">
          <h2 className="text-xl font-serif">Need Confirmation on Room Facilities or Meeting Space?</h2>
          <p className="text-xs sm:text-sm text-[#DCE5DF]">
            Message our reservation desk directly to confirm AC availability, group dining, or meeting room reservations.
          </p>
        </div>
        <a
          href={buildWhatsAppBookingUrl({
            subject:
              'Hello, I would like to confirm specific room amenities and facility availability at Hills and Valley Resorts – Jungle Villa.',
          })}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#128C7E] hover:bg-[#0E7266] text-white text-sm font-medium px-5 py-2.5 transition-colors whitespace-nowrap shrink-0"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span>WhatsApp Booking</span>
        </a>
      </div>
    </div>
  );
}
