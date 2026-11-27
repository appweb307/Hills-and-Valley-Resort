import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { HOTEL_INFO, MEDIA_ASSETS, buildWhatsAppBookingUrl } from '../config/siteConfig';

export function AboutPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <SeoHead
        title="About Us | Hills and Valley Resorts – Jungle Villa, Araku"
        description="Learn about Hills and Valley Resorts – Jungle Villa, a 3-star resort hotel in Kantabamsuguda offering peaceful nature stays and family hospitality in Araku Valley."
        path="/about"
        breadcrumbs={breadcrumbs}
      />
      <Breadcrumbs items={breadcrumbs} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 space-y-4 flex flex-col justify-center">
          <p className="text-xs font-medium text-[#246350]">
            {HOTEL_INFO.category} · {HOTEL_INFO.locationShort}
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#18221D] leading-tight">
            Where Highland Quiet Meets Warm Araku Hospitality
          </h1>
          <p className="text-sm sm:text-base text-[#3B4B42] leading-relaxed">
            Set along the Araku – Visakhapatnam Road near Jyothi Cinema Theatre in Kantabamsuguda, Hills and Valley Resorts – Jungle Villa welcomes travellers seeking an unhurried pause amidst the Eastern Ghats of Andhra Pradesh.
          </p>
          <p className="text-sm sm:text-base text-[#3B4B42] leading-relaxed">
            Designed as a grounded, comfortable base rather than an isolated enclave, the resort connects guests closely with Araku’s natural rhythm—misty mornings, lush green hills, shade-grown coffee culture, and warm, straightforward service backed by a 24-hour front desk.
          </p>
        </div>

        <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#E2DFD5] min-h-[300px]">
          <SafeImage
            src={MEDIA_ASSETS.heroVilla.src}
            alt={MEDIA_ASSETS.heroVilla.alt}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
        <section className="rounded-2xl bg-white border border-[#E2DFD5] p-6 space-y-2.5">
          <h2 className="text-xl font-serif text-[#18221D]">Rooted in Kantabamsuguda</h2>
          <p className="text-sm text-[#3B4B42] leading-relaxed">
            Our location along the main Araku – Visakhapatnam Road offers effortless arrival for families arriving by road or rail, while placing cultural landmarks like the Tribal Museum Araku within an easy approximate 14-minute walk.
          </p>
        </section>

        <section className="rounded-2xl bg-white border border-[#E2DFD5] p-6 space-y-2.5">
          <h2 className="text-xl font-serif text-[#18221D]">Family Holidays &amp; Comfort</h2>
          <p className="text-sm text-[#3B4B42] leading-relaxed">
            With child-friendly facilities, free on-site parking, an on-site restaurant, room service, and both AC and Non-AC room options, the Jungle Villa is thoughtfully arranged for multi-generational family holidays and small group getaways.
          </p>
        </section>

        <section className="rounded-2xl bg-white border border-[#E2DFD5] p-6 space-y-2.5">
          <h2 className="text-xl font-serif text-[#18221D]">Nature Tourism Base</h2>
          <p className="text-sm text-[#3B4B42] leading-relaxed">
            From early-morning cloud views at Madagada and Padmapuram’s botanical gardens to scenic drives toward Borra Caves and Katiki Waterfalls, every corner of Araku Valley opens naturally from our doorstep.
          </p>
        </section>
      </div>

      <section className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#E2DFD5] min-h-[260px]">
          <SafeImage
            src={MEDIA_ASSETS.coffeeValley.src}
            alt={MEDIA_ASSETS.coffeeValley.alt}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="lg:col-span-7 rounded-2xl bg-[#173A2B] text-white p-7 md:p-10 flex flex-col justify-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-serif">
            Transparent Enquiries &amp; Personal Assistance
          </h2>
          <p className="text-sm text-[#DCE5DF] leading-relaxed">
            Rated <span className="tabular-nums font-medium text-white">{HOTEL_INFO.rating}/{HOTEL_INFO.ratingScale}</span> across {HOTEL_INFO.reviewCountText}, we keep our reservation process personal and transparent. Connect with our team via WhatsApp Booking or email to discuss room preferences, family stays, and seasonal travel tips for Araku.
          </p>
          <p className="flex items-start gap-2 text-xs text-[#C8D5CC]">
            <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#E5C17A]" aria-hidden="true" />
            <span>{HOTEL_INFO.fullAddress}</span>
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href={buildWhatsAppBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#128C7E] hover:bg-[#0E7266] text-white text-sm font-medium px-5 py-2.5 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Booking</span>
            </a>
            <Link
              to="/rooms"
              className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-white/30 hover:bg-white/10 text-white text-sm font-medium px-5 py-2.5 transition-colors"
            >
              <span>Browse Accommodation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
