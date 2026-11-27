import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Check, ArrowLeft } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { RoomEnquiryModal } from '../components/RoomEnquiryModal';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { PUBLISHED_ROOM_CATEGORIES } from '../config/roomsConfig';

export function RoomDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const room = PUBLISHED_ROOM_CATEGORIES.find((r) => r.slug === slug);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  if (!room) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center space-y-4">
        <SeoHead
          title="Room Not Found | Hills and Valley Resorts – Jungle Villa"
          description="The requested room category could not be found."
          path={`/rooms/${slug || ''}`}
          noindex
        />
        <h1 className="text-3xl font-serif text-[#18221D]">Room Category Not Found</h1>
        <p className="text-sm text-[#4D5D53]">
          Explore all verified accommodation inquiry categories below.
        </p>
        <Link
          to="/rooms"
          className="inline-flex items-center gap-2 rounded-xl bg-[#1B4D3E] text-white text-sm font-medium px-5 py-2.5"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to All Rooms</span>
        </Link>
      </div>
    );
  }

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Rooms', path: '/rooms' },
    { name: room.name, path: `/rooms/${room.slug}` },
  ];

  const activePhoto = room.images[photoIdx] || room.images[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <SeoHead
        title={`${room.name} | Hills and Valley Resorts – Jungle Villa`}
        description={room.summary}
        path={`/rooms/${room.slug}`}
        breadcrumbs={breadcrumbs}
      />
      <Breadcrumbs items={breadcrumbs} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-3">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#E2DFD5] bg-[#EFECE3]">
            <SafeImage
              src={activePhoto.src}
              alt={activePhoto.alt}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {room.images.map((img, idx) => (
              <button
                key={`${room.slug}-detail-img-${idx}`}
                type="button"
                onClick={() => setPhotoIdx(idx)}
                className={`aspect-[4/3] rounded-xl overflow-hidden border-2 cursor-pointer ${
                  idx === photoIdx ? 'border-[#1B4D3E]' : 'border-transparent opacity-75 hover:opacity-100'
                }`}
              >
                <SafeImage src={img.src} alt={img.alt} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
          <p className="text-xs text-[#526258]">{activePhoto.label}</p>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#246350]">
              {room.shortLabel} · {room.guestGuidance}
            </p>
            <h1 className="text-3xl font-serif text-[#18221D]">{room.name}</h1>
            <p className="text-sm text-[#3B4B42] leading-relaxed">{room.description}</p>
          </div>

          <div className="rounded-2xl bg-white border border-[#E2DFD5] p-5 space-y-4">
            <h2 className="text-base font-serif text-[#18221D]">Listed Features</h2>
            <ul className="space-y-2 text-xs sm:text-sm text-[#3B4B42]">
              {room.verifiedFeatures.map((feat) => (
                <li key={feat} className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#1B4D3E] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-[#EFECE3] space-y-1">
              <h3 className="text-xs font-semibold text-[#18221D]">Confirm With Desk</h3>
              {room.selectRoomNotes.map((n) => (
                <p key={n} className="text-xs text-[#4D5D53]">· {n}</p>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#F2F6F3] border border-[#C6D6CC] p-5 space-y-3">
            <p className="text-sm font-semibold text-[#173A2B]">{room.tariffDisplay}</p>
            <p className="text-xs text-[#4D5D53]">{room.taxNote}</p>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#128C7E] hover:bg-[#0E7266] text-white text-sm font-medium px-5 py-3 transition-colors cursor-pointer"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Booking</span>
            </button>
          </div>
        </div>
      </div>

      <RoomEnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialCategory={room.name}
      />
    </div>
  );
}
