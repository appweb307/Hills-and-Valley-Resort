import React, { useState } from 'react';
import { X, Mail } from 'lucide-react';
import { HOTEL_INFO, buildWhatsAppBookingUrl } from '../config/siteConfig';
import { PUBLISHED_ROOM_CATEGORIES } from '../config/roomsConfig';
import { WhatsAppIcon } from './WhatsAppIcon';

interface RoomEnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCategory?: string;
}

export function RoomEnquiryModal({
  isOpen,
  onClose,
  initialCategory,
}: RoomEnquiryModalProps) {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const dayAfter = new Date(today);
  dayAfter.setDate(today.getDate() + 2);
  const fmt = (d: Date) => d.toISOString().split('T')[0];

  const [guestName, setGuestName] = useState('');
  const [checkIn, setCheckIn] = useState(fmt(tomorrow));
  const [checkOut, setCheckOut] = useState(fmt(dayAfter));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [roomCategory, setRoomCategory] = useState(
    initialCategory || PUBLISHED_ROOM_CATEGORIES[0].name
  );
  const [specialRequirements, setSpecialRequirements] = useState('');

  if (!isOpen) return null;

  const whatsappUrl = buildWhatsAppBookingUrl({
    guestName,
    checkIn,
    checkOut,
    adults,
    children,
    rooms,
    roomCategory,
    specialRequirements,
  });

  const emailHref = `mailto:${HOTEL_INFO.email}?subject=${encodeURIComponent(
    `Reservation Enquiry – ${roomCategory}`
  )}&body=${encodeURIComponent(
    `Guest Name: ${guestName || 'To be shared'}\nCheck-in: ${checkIn}\nCheck-out: ${checkOut}\nAdults: ${adults}\nChildren: ${children}\nRooms: ${rooms}\nRoom Category: ${roomCategory}\nSpecial Requirements: ${specialRequirements || 'None'}`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/55 backdrop-blur-xs p-0 md:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
    >
      <div className="w-full max-w-lg bg-[#FAF8F3] rounded-t-3xl md:rounded-2xl border border-[#E2DFD5] shadow-xl p-6 max-h-[92vh] overflow-y-auto">
        <div className="w-10 h-1 bg-[#D8D3C6] rounded-full mx-auto mb-4 md:hidden" />
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E2DFD5]">
          <div>
            <p className="text-xs font-medium text-[#246350]">Reservation Enquiry</p>
            <h3 id="enquiry-modal-title" className="text-xl font-serif text-[#18221D] mt-0.5">
              Enquire via WhatsApp Booking
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking enquiry"
            className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl border border-[#E2DFD5] bg-white text-[#18221D] hover:bg-[#EFECE3] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-4 space-y-3.5">
          <label className="block">
            <span className="block text-xs font-medium text-[#4D5D53] mb-1">Guest Name</span>
            <input
              type="text"
              value={guestName}
              onChange={(e) => setGuestName(e.target.value)}
              placeholder="Enter your name"
              className="w-full min-h-[44px] rounded-xl border border-[#D8D3C6] bg-white px-3 text-sm text-[#18221D]"
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="block text-xs font-medium text-[#4D5D53] mb-1">Check-in Date</span>
              <input
                type="date"
                min={fmt(today)}
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-[#D8D3C6] bg-white px-3 text-sm text-[#18221D] tabular-nums"
              />
            </label>
            <label className="block">
              <span className="block text-xs font-medium text-[#4D5D53] mb-1">Check-out Date</span>
              <input
                type="date"
                min={checkIn}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full min-h-[44px] rounded-xl border border-[#D8D3C6] bg-white px-3 text-sm text-[#18221D] tabular-nums"
              />
            </label>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <label className="block">
              <span className="block text-xs font-medium text-[#4D5D53] mb-1">Adults</span>
              <select
                value={adults}
                onChange={(e) => setAdults(Number(e.target.value))}
                className="w-full min-h-[44px] rounded-xl border border-[#D8D3C6] bg-white px-2.5 text-sm text-[#18221D] tabular-nums"
              >
                {[1, 2, 3, 4, 5, 6, 8].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="block text-xs font-medium text-[#4D5D53] mb-1">Children</span>
              <select
                value={children}
                onChange={(e) => setChildren(Number(e.target.value))}
                className="w-full min-h-[44px] rounded-xl border border-[#D8D3C6] bg-white px-2.5 text-sm text-[#18221D] tabular-nums"
              >
                {[0, 1, 2, 3, 4].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="block text-xs font-medium text-[#4D5D53] mb-1">Rooms</span>
              <select
                value={rooms}
                onChange={(e) => setRooms(Number(e.target.value))}
                className="w-full min-h-[44px] rounded-xl border border-[#D8D3C6] bg-white px-2.5 text-sm text-[#18221D] tabular-nums"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </label>
          </div>

          <label className="block">
            <span className="block text-xs font-medium text-[#4D5D53] mb-1">Room Category</span>
            <select
              value={roomCategory}
              onChange={(e) => setRoomCategory(e.target.value)}
              className="w-full min-h-[44px] rounded-xl border border-[#D8D3C6] bg-white px-3 text-sm text-[#18221D]"
            >
              {PUBLISHED_ROOM_CATEGORIES.map((cat) => (
                <option key={cat.slug} value={cat.name}>{cat.name}</option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="block text-xs font-medium text-[#4D5D53] mb-1">
              Special Requirements
            </span>
            <textarea
              rows={2}
              value={specialRequirements}
              onChange={(e) => setSpecialRequirements(e.target.value)}
              placeholder="Breakfast enquiry, AC/Non-AC preference, extra bedding..."
              className="w-full rounded-xl border border-[#D8D3C6] bg-white p-3 text-sm text-[#18221D]"
            />
          </label>

          <p className="text-xs text-[#4D5D53]">
            This prepares a direct booking enquiry. Room availability, tariff, and taxes are confirmed by our reservation desk.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#128C7E] hover:bg-[#0E7266] text-white font-medium text-sm px-5 py-2.5 transition-colors whitespace-nowrap"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Booking</span>
            </a>
            <a
              href={emailHref}
              className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl border border-[#D8D3C6] bg-white hover:bg-[#EFECE3] text-[#18221D] font-medium text-sm px-4 py-2.5 transition-colors whitespace-nowrap"
            >
              <Mail className="w-4 h-4 text-[#1B4D3E]" aria-hidden="true" />
              <span>Email Desk</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
