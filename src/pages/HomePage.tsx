import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Star,
  MapPin,
  ArrowRight,
  Wifi,
  Car,
  Utensils,
  Clock,
  Users,
  Briefcase,
  ChevronDown,
  ExternalLink,
  Navigation,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { SafeImage } from '../components/SafeImage';
import { BookingSearchWidget } from '../components/BookingSearchWidget';
import { RoomEnquiryModal } from '../components/RoomEnquiryModal';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { HOTEL_INFO, MEDIA_ASSETS, buildWhatsAppBookingUrl } from '../config/siteConfig';
import { PUBLISHED_ROOM_CATEGORIES } from '../config/roomsConfig';
import { AMENITIES_CATEGORIES } from '../config/amenitiesConfig';
import { TOURIST_DESTINATIONS, TRAVEL_TIME_DISCLAIMER } from '../config/destinationsConfig';
import { ARAKU_ACTIVITIES } from '../config/activitiesConfig';
import { FAQ_ITEMS } from '../config/faqConfig';

export function HomePage() {
  const [enquiryRoom, setEnquiryRoom] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const featuredDestinations = TOURIST_DESTINATIONS.slice(0, 6);
  const featuredActivities = ARAKU_ACTIVITIES.slice(0, 4);
  const homeFaqs = FAQ_ITEMS.slice(0, 5);

  return (
    <>
      <SeoHead
        title="Hills and Valley Resorts – Jungle Villa | 3-Star Resort in Araku Valley"
        description="Book your stay enquiry at Hills and Valley Resorts – Jungle Villa in Kantabamsuguda, Araku Valley. Rated 4.3/5 from ~1.4K Google reviews. Direct WhatsApp Booking."
        path="/"
      />

      {/* 1–5. Hero Section: Jungle Villa, Hotel Name, Location, 3-Star Category, 4.3/5 Rating, ~1.4K Reviews */}
      <section className="relative overflow-hidden bg-[#173A2B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#D3DDD6] tabular-nums">
              <span>{HOTEL_INFO.category}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-white font-medium">
                <Star className="w-3.5 h-3.5 fill-[#EAB308] text-[#EAB308]" aria-hidden="true" />
                {HOTEL_INFO.rating} / {HOTEL_INFO.ratingScale} Google Rating
              </span>
              <span aria-hidden="true">·</span>
              <span>{HOTEL_INFO.reviewCountText}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-medium leading-[1.12] tracking-tight text-white">
              {HOTEL_INFO.name}
            </h1>

            <p className="text-sm sm:text-base text-[#DCE5DF] leading-relaxed max-w-xl">
              Nestled along the Araku – Visakhapatnam Road in Kantabamsuguda, experience a calm hill-station retreat surrounded by Eastern Ghats greenery, mist-filled mornings, and effortless access to Araku Valley’s waterfalls, museums, and coffee landscapes.
            </p>

            <p className="flex items-start gap-2 text-xs sm:text-sm text-[#C8D5CC]">
              <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#E5C17A]" aria-hidden="true" />
              <span>{HOTEL_INFO.fullAddress}</span>
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[46px] inline-flex items-center gap-2 rounded-xl bg-[#128C7E] hover:bg-[#0E7266] text-white font-medium text-sm px-6 py-3 transition-colors whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Booking</span>
              </a>
              <Link
                to="/rooms"
                className="min-h-[46px] inline-flex items-center gap-2 rounded-xl border border-white/30 hover:bg-white/10 text-white font-medium text-sm px-5 py-3 transition-colors whitespace-nowrap shrink-0"
              >
                <span>Explore Rooms</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-64 sm:h-80 lg:h-full min-h-[320px] rounded-2xl overflow-hidden border border-white/15">
              <SafeImage
                src={MEDIA_ASSETS.heroVilla.src}
                alt={MEDIA_ASSETS.heroVilla.alt}
                loading="eager"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-4">
                <p className="text-xs text-[#F8F6F0]/90">
                  {MEDIA_ASSETS.heroVilla.caption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Booking Search Form */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-6 relative z-10">
        <BookingSearchWidget />
      </div>

      {/* 6. Hotel Introduction & 4-Column Quick Highlights */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-medium text-[#246350]">
              Kantabamsuguda · Araku Region, Andhra Pradesh
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif text-[#18221D]">
              A Peaceful Jungle Villa Base in the Heart of Araku
            </h2>
            <p className="text-sm sm:text-base text-[#3B4B42] leading-relaxed">
              Whether you are planning a restorative family holiday, a scenic weekend drive from Visakhapatnam, or an unhurried nature escape across the Eastern Ghats, Hills and Valley Resorts – Jungle Villa places you minutes away from Araku’s cultural and natural landmarks while offering welcoming hill-station hospitality.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4D3E] hover:underline"
            >
              <span>Read Our Story</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5">
            <div className="rounded-2xl bg-white border border-[#E2DFD5] p-4">
              <p className="text-xs text-[#4D5D53]">Google Guest Score</p>
              <p className="text-2xl font-serif text-[#18221D] mt-1 tabular-nums">4.3 / 5</p>
              <p className="text-xs text-[#526258] mt-1 tabular-nums">~1.4K Google Reviews</p>
            </div>
            <div className="rounded-2xl bg-white border border-[#E2DFD5] p-4">
              <p className="text-xs text-[#4D5D53]">Hotel Category</p>
              <p className="text-2xl font-serif text-[#18221D] mt-1">3-Star</p>
              <p className="text-xs text-[#526258] mt-1">Resort Hotel</p>
            </div>
            <div className="rounded-2xl bg-white border border-[#E2DFD5] p-4">
              <p className="text-xs text-[#4D5D53]">Tribal Museum Walk</p>
              <p className="text-2xl font-serif text-[#18221D] mt-1 tabular-nums">~14 min</p>
              <p className="text-xs text-[#526258] mt-1">Walking reference</p>
            </div>
            <div className="rounded-2xl bg-white border border-[#E2DFD5] p-4">
              <p className="text-xs text-[#4D5D53]">Reception &amp; Parking</p>
              <p className="text-2xl font-serif text-[#18221D] mt-1 tabular-nums">24-Hr</p>
              <p className="text-xs text-[#526258] mt-1">Front desk &amp; free parking</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8–9. Featured Accommodation & Verification-Safe Enquiry Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-medium text-[#246350]">Accommodation Options</p>
            <h2 className="text-2xl sm:text-3xl font-serif text-[#18221D] mt-1">
              Featured Stays &amp; Room Enquiries
            </h2>
          </div>
          <Link
            to="/rooms"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4D3E] hover:underline whitespace-nowrap"
          >
            <span>View All Rooms</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <p className="text-xs text-[#4D5D53] mb-6 max-w-3xl">
          Room tariffs, tax breakdowns, and exact category availability are confirmed directly by the Hills and Valley Resorts – Jungle Villa reservation desk so guests never encounter outdated or unverified rates.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {PUBLISHED_ROOM_CATEGORIES.map((room) => (
            <article
              key={room.slug}
              className="rounded-2xl bg-white border border-[#E2DFD5] overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-[#EFECE3]">
                  <SafeImage
                    src={room.images[0].src}
                    alt={room.images[0].alt}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 space-y-2.5">
                  <p className="text-xs text-[#4D5D53]">{room.guestGuidance}</p>
                  <h3 className="text-lg font-serif text-[#18221D] leading-snug">
                    <Link to={`/rooms/${room.slug}`} className="hover:text-[#1B4D3E]">
                      {room.name}
                    </Link>
                  </h3>
                  <p className="text-xs text-[#3B4B42] leading-relaxed">
                    {room.summary}
                  </p>
                  <ul className="pt-1 space-y-1 text-xs text-[#4D5D53]">
                    {room.verifiedFeatures.slice(0, 3).map((feat) => (
                      <li key={feat}>· {feat}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-[#EFECE3] space-y-3">
                <div>
                  <p className="text-xs font-medium text-[#173A2B]">{room.tariffDisplay}</p>
                  <p className="text-[11px] text-[#526258]">{room.taxNote}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEnquiryRoom(room.name)}
                    className="flex-1 min-h-[42px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#128C7E] hover:bg-[#0E7266] text-white text-xs font-medium px-3 py-2 transition-colors whitespace-nowrap cursor-pointer"
                  >
                    <WhatsAppIcon className="w-3.5 h-3.5" />
                    <span>WhatsApp Booking</span>
                  </button>
                  <Link
                    to={`/rooms/${room.slug}`}
                    className="min-h-[42px] inline-flex items-center justify-center rounded-xl border border-[#D8D3C6] hover:bg-[#FAF8F3] text-xs font-medium text-[#18221D] px-3 py-2 whitespace-nowrap"
                  >
                    Details
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 10. Hotel Amenities Overview */}
      <section className="bg-[#EFECE3]/70 border-y border-[#E2DFD5] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium text-[#246350]">Listed Facilities</p>
              <h2 className="text-2xl sm:text-3xl font-serif text-[#18221D] mt-1">
                Resort Amenities &amp; Guest Services
              </h2>
            </div>
            <Link
              to="/amenities"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4D3E] hover:underline whitespace-nowrap"
            >
              <span>All 8 Amenity Categories</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { icon: Wifi, title: 'Free Wi-Fi', text: 'Listed complimentary wireless internet access across guest areas.' },
              { icon: Car, title: 'Free Parking', text: 'Complimentary on-site parking along the Araku – Visakhapatnam Road.' },
              { icon: Utensils, title: 'Restaurant & Room Service', text: 'On-site dining and room service; breakfast available at extra charge.' },
              { icon: Clock, title: '24-Hour Front Desk', text: 'Round-the-clock reception desk assistance for arrivals and guidance.' },
              { icon: Users, title: 'Child-Friendly Facilities', text: 'Welcoming grounds suited for families and children travelling together.' },
              { icon: Briefcase, title: 'Meeting Rooms', text: 'Listed meeting room spaces for small groups; confirm availability in advance.' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white border border-[#E2DFD5] p-5 flex items-start gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#F2F6F3] flex items-center justify-center shrink-0 text-[#1B4D3E]">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-serif text-[#18221D]">{item.title}</h3>
                    <p className="text-xs text-[#4D5D53] mt-1 leading-relaxed">{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-xs text-[#526258] mt-5">
            Note: Amenities reflect current Google Hotels listings ({AMENITIES_CATEGORIES.length} categories). Select-room amenities such as air conditioning, refrigerator, minibar, and coffee maker should be confirmed on enquiry.
          </p>
        </div>
      </section>

      {/* 11 & 12. Restaurant & Dining + Nature & Jungle Experience (Balanced 2-Column Split) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#E2DFD5] min-h-[280px]">
            <SafeImage
              src={MEDIA_ASSETS.diningTerrace.src}
              alt={MEDIA_ASSETS.diningTerrace.alt}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
            <p className="text-xs font-medium text-[#246350]">On-Site Hospitality</p>
            <h2 className="text-2xl sm:text-3xl font-serif text-[#18221D]">
              Restaurant &amp; In-Room Dining
            </h2>
            <p className="text-sm sm:text-base text-[#3B4B42] leading-relaxed">
              Enjoy the convenience of an on-site restaurant and room service during your stay in Kantabamsuguda. Breakfast is available at an additional charge unless included in a confirmed stay package—reach out via WhatsApp Booking to confirm daily dining hours and meal plans before arrival.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/restaurant"
                className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#1B4D3E] hover:bg-[#143A2E] text-white text-sm font-medium px-5 py-2.5 transition-colors"
              >
                <span>Explore Dining Page</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <a
                href={buildWhatsAppBookingUrl({
                  subject: 'Hello, I would like to enquire about dining and breakfast options at Hills and Valley Resorts – Jungle Villa.',
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-[#D8D3C6] bg-white hover:bg-[#EFECE3] text-[#18221D] text-sm font-medium px-4 py-2.5 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#128C7E]" />
                <span>WhatsApp Booking</span>
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 lg:order-2 rounded-2xl overflow-hidden border border-[#E2DFD5] min-h-[280px]">
            <SafeImage
              src={MEDIA_ASSETS.coffeeValley.src}
              alt={MEDIA_ASSETS.coffeeValley.alt}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 lg:order-1 flex flex-col justify-center space-y-4">
            <p className="text-xs font-medium text-[#246350]">Eastern Ghats Surroundings</p>
            <h2 className="text-2xl sm:text-3xl font-serif text-[#18221D]">
              Nature &amp; Jungle Villa Atmosphere
            </h2>
            <p className="text-sm sm:text-base text-[#3B4B42] leading-relaxed">
              Surrounded by the crisp mountain air and emerald slopes of the Araku region, the Jungle Villa offers a restorative pause from coastal city heat. Spend quiet mornings breathing in valley mist before setting out to explore coffee museums, pine groves, cascading forest streams, and tribal heritage centres.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/araku-travel-guide"
                className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-[#1B4D3E] text-[#1B4D3E] hover:bg-[#1B4D3E] hover:text-white text-sm font-medium px-5 py-2.5 transition-colors"
              >
                <span>Read Araku Travel Guide</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 13. Nearby Tourist Destinations */}
      <section className="bg-white border-y border-[#E2DFD5] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-medium text-[#246350]">15 Verified Regional Stops</p>
              <h2 className="text-2xl sm:text-3xl font-serif text-[#18221D] mt-1">
                Nearby Tourist Places Around Kantabamsuguda
              </h2>
            </div>
            <Link
              to="/nearby-places"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4D3E] hover:underline whitespace-nowrap"
            >
              <span>Explore All 15 Destinations</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredDestinations.map((dest) => (
              <article
                key={dest.slug}
                className="rounded-2xl bg-[#FAF8F3] border border-[#E2DFD5] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden">
                    <SafeImage
                      src={dest.image}
                      alt={dest.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <p className="text-xs text-[#4D5D53] tabular-nums">
                      {dest.category} · {dest.travelTimeEstimate} ({dest.travelMode})
                    </p>
                    <h3 className="text-lg font-serif text-[#18221D]">
                      <Link to={`/nearby-places/${dest.slug}`} className="hover:text-[#1B4D3E]">
                        {dest.name}
                      </Link>
                    </h3>
                    <p className="text-xs text-[#3B4B42] leading-relaxed">{dest.summary}</p>
                  </div>
                </div>
                <div className="px-5 pb-5 flex items-center justify-between gap-2 text-xs">
                  <Link
                    to={`/nearby-places/${dest.slug}`}
                    className="font-medium text-[#1B4D3E] hover:underline"
                  >
                    Read Guide
                  </Link>
                  <a
                    href={dest.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#3B4B42] hover:text-[#173A2B]"
                  >
                    <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          <p className="text-xs text-[#526258] mt-6 leading-relaxed">
            {TRAVEL_TIME_DISCLAIMER}
          </p>
        </div>
      </section>

      {/* 14. Araku Valley Activities + 15. Photo Gallery Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 space-y-14">
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-medium text-[#246350]">Things To Do in Araku</p>
              <h2 className="text-2xl sm:text-3xl font-serif text-[#18221D] mt-1">
                Araku Valley Activities &amp; Experiences
              </h2>
            </div>
            <Link
              to="/activities"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4D3E] hover:underline whitespace-nowrap"
            >
              <span>View All 12 Experiences</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredActivities.map((act) => (
              <div
                key={act.id}
                className="rounded-2xl bg-white border border-[#E2DFD5] p-5 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <p className="text-[11px] text-[#4D5D53]">{act.providerType}</p>
                  <h3 className="text-base font-serif text-[#18221D]">{act.title}</h3>
                  <p className="text-xs text-[#3B4B42] leading-relaxed">{act.description}</p>
                </div>
                <p className="text-[11px] text-[#526258] pt-2 border-t border-[#EFECE3] tabular-nums">
                  {act.approxTravelTime}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 15. Photo Gallery Strip */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-medium text-[#246350]">Visual Tour</p>
              <h2 className="text-2xl sm:text-3xl font-serif text-[#18221D] mt-1">
                Resort Ambiance &amp; Araku Landscapes
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1B4D3E] hover:underline whitespace-nowrap"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              MEDIA_ASSETS.heroVilla,
              MEDIA_ASSETS.roomInterior,
              MEDIA_ASSETS.diningTerrace,
              MEDIA_ASSETS.waterfallScenery,
            ].map((asset) => (
              <Link
                key={asset.src}
                to="/gallery"
                className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#E2DFD5]"
              >
                <SafeImage
                  src={asset.src}
                  alt={asset.alt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent p-3">
                  <p className="text-[11px] text-white/95 line-clamp-2">{asset.caption}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 16 & 17. Guest Experience & Direct WhatsApp Reservation CTA */}
      <section className="bg-[#173A2B] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs text-[#C8D5CC] tabular-nums">
              Guest Rating Summary · {HOTEL_INFO.rating} / {HOTEL_INFO.ratingScale} ({HOTEL_INFO.reviewCountText})
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif text-white">
              Plan Your Araku Stay Directly With Our Reservation Desk
            </h2>
            <p className="text-sm text-[#DCE5DF] leading-relaxed max-w-2xl">
              Skip automated guesswork. Message our team via WhatsApp Booking or email to verify real-time room availability, AC/Non-AC options, breakfast additions, and family room arrangements for your exact travel dates.
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            <a
              href={buildWhatsAppBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] inline-flex items-center gap-2 rounded-xl bg-[#128C7E] hover:bg-[#0E7266] text-white font-medium text-sm px-6 py-3 transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Booking</span>
            </a>
            <a
              href={`mailto:${HOTEL_INFO.email}`}
              className="min-h-[46px] inline-flex items-center gap-2 rounded-xl border border-white/30 hover:bg-white/10 text-white font-medium text-sm px-5 py-3 transition-colors whitespace-nowrap"
            >
              <span>Email Reservation Desk</span>
            </a>
          </div>
        </div>
      </section>

      {/* 18. Google Maps Location & 19. Frequently Asked Questions */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-6 space-y-4">
          <p className="text-xs font-medium text-[#246350]">Find Us in Kantabamsuguda</p>
          <h2 className="text-2xl sm:text-3xl font-serif text-[#18221D]">
            Location &amp; Google Maps
          </h2>
          <p className="text-sm text-[#3B4B42] leading-relaxed">
            {HOTEL_INFO.fullAddress}
          </p>
          <div className="rounded-2xl overflow-hidden border border-[#E2DFD5] bg-white h-72">
            <iframe
              title="Hills and Valley Resorts – Jungle Villa Location Map"
              src={HOTEL_INFO.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={HOTEL_INFO.mapsShareLink}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#1B4D3E] hover:bg-[#143A2E] text-white text-xs font-medium px-4 py-2.5 transition-colors"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" aria-hidden="true" />
            </a>
            <Link
              to="/contact"
              className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-[#D8D3C6] bg-white hover:bg-[#EFECE3] text-xs font-medium text-[#18221D] px-4 py-2.5 transition-colors"
            >
              <span>Full Contact &amp; Enquiry Form</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#246350]">Guest Information</p>
              <h2 className="text-2xl sm:text-3xl font-serif text-[#18221D] mt-1">
                Frequently Asked Questions
              </h2>
            </div>
            <Link to="/faq" className="text-xs font-medium text-[#1B4D3E] hover:underline whitespace-nowrap">
              View All FAQs
            </Link>
          </div>

          <div className="divide-y divide-[#E2DFD5] rounded-2xl border border-[#E2DFD5] bg-white">
            {homeFaqs.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="p-4">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="w-full flex items-center justify-between gap-3 text-left text-sm font-medium text-[#18221D] cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 text-[#4D5D53] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 text-xs sm:text-sm text-[#4D5D53] leading-relaxed">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <RoomEnquiryModal
        isOpen={Boolean(enquiryRoom)}
        onClose={() => setEnquiryRoom(null)}
        initialCategory={enquiryRoom || undefined}
      />
    </>
  );
}
