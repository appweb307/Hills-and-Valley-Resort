import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Info, ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { RoomEnquiryModal } from '../components/RoomEnquiryModal';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { PUBLISHED_ROOM_CATEGORIES } from '../config/roomsConfig';

export function RoomsPage() {
  const [selectedRoomForModal, setSelectedRoomForModal] = useState<string | null>(null);
  const [activePhotoIndexBySlug, setActivePhotoIndexBySlug] = useState<Record<string, number>>({});

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Rooms & Accommodation', path: '/rooms' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <SeoHead
        title="Rooms & Accommodation | Hills and Valley Resorts – Jungle Villa"
        description="Explore AC, Non-AC, Family, and Jungle Villa stay categories at Hills and Valley Resorts – Jungle Villa in Araku Valley. Request current availability and tariffs via WhatsApp Booking."
        path="/rooms"
        breadcrumbs={breadcrumbs}
      />
      <Breadcrumbs items={breadcrumbs} />

      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-medium text-[#246350]">Accommodation in Araku Valley</p>
        <h1 className="text-3xl sm:text-4xl font-serif text-[#18221D]">
          Rooms &amp; Stay Categories
        </h1>
        <p className="text-sm sm:text-base text-[#3B4B42] leading-relaxed">
          Choose the stay style that best fits your group size and weather preference. Every accommodation inquiry is reviewed directly by our reservation desk to provide confirmed availability, exact room amenities, and current seasonal tariffs.
        </p>
      </div>

      {/* Transparency Notice regarding Room Price Verification */}
      <div className="mt-6 rounded-2xl border border-[#C6D6CC] bg-[#F2F6F3] p-4 sm:p-5 flex items-start gap-3">
        <Info className="w-5 h-5 text-[#1B4D3E] shrink-0 mt-0.5" aria-hidden="true" />
        <div className="text-xs sm:text-sm text-[#2D3E34] leading-relaxed">
          <p className="font-semibold text-[#18221D]">
            Tariff &amp; Room Allocation Verification
          </p>
          <p className="mt-1">
            To protect guests from inaccurate or unverified third-party rates, room tariffs and tax breakdowns are not auto-published until confirmed directly with the property for your travel dates. Click <strong>WhatsApp Booking</strong> on any category to receive your official quote.
          </p>
        </div>
      </div>

      <div className="mt-10 space-y-8">
        {PUBLISHED_ROOM_CATEGORIES.map((room) => {
          const activeIdx = activePhotoIndexBySlug[room.slug] ?? 0;
          const activeImg = room.images[activeIdx] || room.images[0];

          return (
            <article
              key={room.slug}
              className="rounded-2xl bg-white border border-[#E2DFD5] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Multi-photo gallery column */}
              <div className="lg:col-span-5 bg-[#EFECE3] flex flex-col justify-between p-4 gap-3">
                <div className="aspect-[4/3] rounded-xl overflow-hidden">
                  <SafeImage
                    src={activeImg.src}
                    alt={activeImg.alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {room.images.map((img, idx) => (
                    <button
                      key={`${room.slug}-thumb-${idx}`}
                      type="button"
                      onClick={() =>
                        setActivePhotoIndexBySlug((prev) => ({ ...prev, [room.slug]: idx }))
                      }
                      className={`aspect-[4/3] rounded-lg overflow-hidden border-2 transition-opacity cursor-pointer ${
                        idx === activeIdx
                          ? 'border-[#1B4D3E] opacity-100'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                      aria-label={`View ${img.label} for ${room.name}`}
                    >
                      <SafeImage src={img.src} alt={img.alt} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-[#526258]">{activeImg.label}</p>
              </div>

              {/* Details & Enquiry column */}
              <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <p className="text-xs text-[#246350] font-medium">
                    {room.shortLabel} · {room.guestGuidance}
                  </p>
                  <h2 className="text-2xl font-serif text-[#18221D]">
                    <Link to={`/rooms/${room.slug}`} className="hover:text-[#1B4D3E]">
                      {room.name}
                    </Link>
                  </h2>
                  <p className="text-sm text-[#3B4B42] leading-relaxed">{room.description}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div>
                      <h3 className="text-xs font-semibold text-[#18221D] mb-2">
                        Listed Features
                      </h3>
                      <ul className="space-y-1.5 text-xs text-[#3B4B42]">
                        {room.verifiedFeatures.map((feat) => (
                          <li key={feat} className="flex items-start gap-1.5">
                            <Check className="w-3.5 h-3.5 text-[#1B4D3E] shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold text-[#18221D] mb-2">
                        Confirm on Enquiry
                      </h3>
                      <ul className="space-y-1.5 text-xs text-[#4D5D53]">
                        {room.selectRoomNotes.map((note) => (
                          <li key={note}>· {note}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#EFECE3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-[#173A2B]">{room.tariffDisplay}</p>
                    <p className="text-xs text-[#526258]">{room.taxNote}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setSelectedRoomForModal(room.name)}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#128C7E] hover:bg-[#0E7266] text-white text-xs font-medium px-5 py-2.5 transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>WhatsApp Booking</span>
                    </button>
                    <Link
                      to={`/rooms/${room.slug}`}
                      className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D8D3C6] hover:bg-[#FAF8F3] text-xs font-medium text-[#18221D] px-4 py-2.5 transition-colors whitespace-nowrap"
                    >
                      <span>Room Details</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <RoomEnquiryModal
        isOpen={Boolean(selectedRoomForModal)}
        onClose={() => setSelectedRoomForModal(null)}
        initialCategory={selectedRoomForModal || undefined}
      />
    </div>
  );
}
