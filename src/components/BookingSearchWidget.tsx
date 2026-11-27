import React, { useState } from 'react';
import { CalendarDays, Users, BedDouble, Search, Mail, CheckCircle2, AlertCircle } from 'lucide-react';
import { PUBLISHED_ROOM_CATEGORIES } from '../config/roomsConfig';
import { HOTEL_INFO, buildWhatsAppBookingUrl } from '../config/siteConfig';
import { WhatsAppIcon } from './WhatsAppIcon';

interface BookingSearchWidgetProps {
  defaultRoomCategory?: string;
}

export function BookingSearchWidget({ defaultRoomCategory }: BookingSearchWidgetProps) {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  const dayAfter = new Date(today);
  dayAfter.setDate(today.getDate() + 2);

  const fmt = (d: Date) => d.toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(fmt(tomorrow));
  const [checkOut, setCheckOut] = useState(fmt(dayAfter));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [roomCategory, setRoomCategory] = useState(
    defaultRoomCategory || PUBLISHED_ROOM_CATEGORIES[0].name
  );
  const [guestName, setGuestName] = useState('');
  const [specialRequirements, setSpecialRequirements] = useState('');
  const [error, setError] = useState('');
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!checkIn || !checkOut) {
      setError('Please select both check-in and check-out dates.');
      return;
    }

    if (new Date(checkOut) <= new Date(checkIn)) {
      setError('Check-out date must be after the check-in date.');
      return;
    }

    const url = buildWhatsAppBookingUrl({
      guestName,
      checkIn,
      checkOut,
      adults,
      children,
      rooms,
      roomCategory,
      specialRequirements,
    });
    setPreparedUrl(url);
  };

  const mailtoSubject = encodeURIComponent(
    `Room Availability Enquiry – ${roomCategory} (${checkIn} to ${checkOut})`
  );
  const mailtoBody = encodeURIComponent(
    `Hello Hills and Valley Resorts – Jungle Villa Reservation Desk,\n\nI would like to check room availability and current tariff:\n- Guest Name: ${guestName || 'To be shared'}\n- Check-in Date: ${checkIn}\n- Check-out Date: ${checkOut}\n- Adults: ${adults}\n- Children: ${children}\n- Number of Rooms: ${rooms}\n- Room Category: ${roomCategory}\n- Special Requirements: ${specialRequirements || 'None'}\n\nPlease share availability, tariff, and booking instructions.`
  );

  return (
    <section
      aria-label="Room availability enquiry search"
      className="bg-white rounded-2xl border border-[#E2DFD5] shadow-sm p-5 md:p-7"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-5 border-b border-[#EFECE3]">
        <div>
          <p className="text-xs font-medium text-[#246350] tracking-wide">
            Direct Reservation Desk Enquiry
          </p>
          <h2 className="text-2xl md:text-3xl font-serif text-[#18221D] mt-1">
            Check Availability & Tariff
          </h2>
        </div>
        <p className="text-xs text-[#4D5D53] max-w-md">
          Availability and seasonal tariffs are confirmed directly by the resort desk via WhatsApp Booking or email—never auto-confirmed.
        </p>
      </div>

      <form onSubmit={handleSearch} className="mt-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3.5">
          {/* Check-in */}
          <label className="block">
            <span className="flex items-center gap-1.5 text-xs font-medium text-[#4D5D53] mb-1.5">
              <CalendarDays className="w-3.5 h-3.5 text-[#1B4D3E]" aria-hidden="true" />
              Check-in Date
            </span>
            <input
              type="date"
              min={fmt(today)}
              value={checkIn}
              onChange={(e) => {
                setCheckIn(e.target.value);
                setPreparedUrl(null);
              }}
              required
              className="w-full min-h-[44px] rounded-xl border border-[#D8D3C6] bg-[#FAF8F3] px-3 text-sm text-[#18221D] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]"
            />
          </label>

          {/* Check-out */}
          <label className="block">
            <span className="flex items-center gap-1.5 text-xs font-medium text-[#4D5D53] mb-1.5">
              <CalendarDays className="w-3.5 h-3.5 text-[#1B4D3E]" aria-hidden="true" />
              Check-out Date
            </span>
            <input
              type="date"
              min={checkIn || fmt(tomorrow)}
              value={checkOut}
              onChange={(e) => {
                setCheckOut(e.target.value);
                setPreparedUrl(null);
              }}
              required
              className="w-full min-h-[44px] rounded-xl border border-[#D8D3C6] bg-[#FAF8F3] px-3 text-sm text-[#18221D] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]"
            />
          </label>

          {/* Adults */}
          <label className="block">
            <span className="flex items-center gap-1.5 text-xs font-medium text-[#4D5D53] mb-1.5">
              <Users className="w-3.5 h-3.5 text-[#1B4D3E]" aria-hidden="true" />
              Adults
            </span>
            <select
              value={adults}
              onChange={(e) => {
                setAdults(Number(e.target.value));
                setPreparedUrl(null);
              }}
              className="w-full min-h-[44px] rounded-xl border border-[#D8D3C6] bg-[#FAF8F3] px-3 text-sm text-[#18221D] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]"
            >
              {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'Adult' : 'Adults'}
                </option>
              ))}
            </select>
          </label>

          {/* Children */}
          <label className="block">
            <span className="flex items-center gap-1.5 text-xs font-medium text-[#4D5D53] mb-1.5">
              <Users className="w-3.5 h-3.5 text-[#1B4D3E]" aria-hidden="true" />
              Children
            </span>
            <select
              value={children}
              onChange={(e) => {
                setChildren(Number(e.target.value));
                setPreparedUrl(null);
              }}
              className="w-full min-h-[44px] rounded-xl border border-[#D8D3C6] bg-[#FAF8F3] px-3 text-sm text-[#18221D] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]"
            >
              {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'Child' : 'Children'}
                </option>
              ))}
            </select>
          </label>

          {/* Rooms */}
          <label className="block">
            <span className="flex items-center gap-1.5 text-xs font-medium text-[#4D5D53] mb-1.5">
              <BedDouble className="w-3.5 h-3.5 text-[#1B4D3E]" aria-hidden="true" />
              Rooms
            </span>
            <select
              value={rooms}
              onChange={(e) => {
                setRooms(Number(e.target.value));
                setPreparedUrl(null);
              }}
              className="w-full min-h-[44px] rounded-xl border border-[#D8D3C6] bg-[#FAF8F3] px-3 text-sm text-[#18221D] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'Room' : 'Rooms'}
                </option>
              ))}
            </select>
          </label>

          {/* Room Category */}
          <label className="block">
            <span className="flex items-center gap-1.5 text-xs font-medium text-[#4D5D53] mb-1.5">
              <BedDouble className="w-3.5 h-3.5 text-[#1B4D3E]" aria-hidden="true" />
              Room Category
            </span>
            <select
              value={roomCategory}
              onChange={(e) => {
                setRoomCategory(e.target.value);
                setPreparedUrl(null);
              }}
              className="w-full min-h-[44px] rounded-xl border border-[#D8D3C6] bg-[#FAF8F3] px-3 text-sm text-[#18221D] focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]"
            >
              {PUBLISHED_ROOM_CATEGORIES.map((cat) => (
                <option key={cat.slug} value={cat.name}>
                  {cat.shortLabel}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Optional Guest Name & Requirements */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 items-end">
          <label className="block md:col-span-4">
            <span className="block text-xs font-medium text-[#4D5D53] mb-1.5">
              Guest Name (Optional)
            </span>
            <input
              type="text"
              value={guestName}
              onChange={(e) => {
                setGuestName(e.target.value);
                setPreparedUrl(null);
              }}
              placeholder="Your full name"
              className="w-full min-h-[44px] rounded-xl border border-[#D8D3C6] bg-[#FAF8F3] px-3 text-sm text-[#18221D] placeholder:text-[#7D8A82] focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]"
            />
          </label>

          <label className="block md:col-span-5">
            <span className="block text-xs font-medium text-[#4D5D53] mb-1.5">
              Special Requirements (Optional)
            </span>
            <input
              type="text"
              value={specialRequirements}
              onChange={(e) => {
                setSpecialRequirements(e.target.value);
                setPreparedUrl(null);
              }}
              placeholder="AC preference, ground floor, early arrival, breakfast..."
              className="w-full min-h-[44px] rounded-xl border border-[#D8D3C6] bg-[#FAF8F3] px-3 text-sm text-[#18221D] placeholder:text-[#7D8A82] focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]"
            />
          </label>

          <div className="md:col-span-3">
            <button
              type="submit"
              className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B4D3E] hover:bg-[#143A2E] text-white font-medium text-sm px-5 py-2.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              Search Rooms
            </button>
          </div>
        </div>

        {error && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800"
          >
            <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
        )}

        {preparedUrl && (
          <div className="rounded-xl border border-[#C6D6CC] bg-[#F2F6F3] p-4 space-y-3">
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-[#1B4D3E] shrink-0 mt-0.5" aria-hidden="true" />
              <div className="text-sm text-[#18221D]">
                <p className="font-semibold">
                  Booking Enquiry Ready for {roomCategory}
                </p>
                <p className="text-xs text-[#4D5D53] mt-0.5 tabular-nums">
                  {checkIn} to {checkOut} · {adults} Adults, {children} Children · {rooms} {rooms === 1 ? 'Room' : 'Rooms'}
                </p>
                <p className="text-xs text-[#4D5D53] mt-1">
                  Note: Sending this enquiry requests real-time availability and current tariff from our reservation desk; your booking is not confirmed until you receive a reply.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={preparedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-xl bg-[#128C7E] hover:bg-[#0E7266] text-white text-sm font-medium px-5 py-2.5 transition-colors whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Booking</span>
              </a>
              <a
                href={`mailto:${HOTEL_INFO.email}?subject=${mailtoSubject}&body=${mailtoBody}`}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-xl border border-[#1B4D3E]/30 bg-white hover:bg-[#FAF8F3] text-[#18221D] text-sm font-medium px-4 py-2.5 transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4 text-[#1B4D3E]" aria-hidden="true" />
                <span>Send via Email</span>
              </a>
            </div>
          </div>
        )}
      </form>
    </section>
  );
}
