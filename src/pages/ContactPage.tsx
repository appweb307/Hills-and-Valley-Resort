import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Mail, ExternalLink, Navigation, CheckCircle2, AlertCircle } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { HOTEL_INFO, buildWhatsAppBookingUrl } from '../config/siteConfig';
import { TOURIST_DESTINATIONS } from '../config/destinationsConfig';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2 Adults');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState('');
  const [preparedWhatsApp, setPreparedWhatsApp] = useState<string | null>(null);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Location & Contact', path: '/contact' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (honeypot) {
      return; // Basic spam protection
    }

    if (!name.trim()) {
      setError('Please enter your name so the reservation desk can address your enquiry.');
      return;
    }

    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address or leave the optional field blank.');
      return;
    }

    const url = buildWhatsAppBookingUrl({
      guestName: name.trim(),
      checkIn: checkIn || 'To be confirmed',
      checkOut: checkOut || 'To be confirmed',
      adults: guests,
      specialRequirements: `${message.trim() || 'General contact enquiry'}${
        email.trim() ? ` (Reply Email: ${email.trim()})` : ''
      }`,
    });

    setPreparedWhatsApp(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <SeoHead
        title="Location & Contact | Hills and Valley Resorts – Jungle Villa, Araku"
        description="Find directions to Hills and Valley Resorts – Jungle Villa near Jyothi Cinema Theatre, Kantabamsuguda, Araku Valley. Reach our reservation desk via WhatsApp Booking or email."
        path="/contact"
        breadcrumbs={breadcrumbs}
      />
      <Breadcrumbs items={breadcrumbs} />

      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-medium text-[#246350]">Kantabamsuguda · Araku Valley</p>
        <h1 className="text-3xl sm:text-4xl font-serif text-[#18221D]">
          Location &amp; Reservation Contact
        </h1>
        <p className="text-sm sm:text-base text-[#3B4B42] leading-relaxed">
          Located conveniently on the Araku – Visakhapatnam Road near Jyothi Cinema Theatre, our property welcomes direct enquiries through WhatsApp Booking, live chat, and email.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Official Address & Direct Channels */}
        <div className="lg:col-span-5 space-y-6">
          <section className="rounded-2xl bg-white border border-[#E2DFD5] p-6 space-y-5">
            <div>
              <h2 className="text-xl font-serif text-[#18221D]">{HOTEL_INFO.name}</h2>
              <p className="text-xs text-[#4D5D53] mt-1 tabular-nums">
                {HOTEL_INFO.category} · {HOTEL_INFO.rating}/{HOTEL_INFO.ratingScale} ({HOTEL_INFO.reviewCountText})
              </p>
            </div>

            <div className="space-y-1.5 text-sm text-[#3B4B42]">
              <p className="font-medium text-[#18221D] flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#1B4D3E]" aria-hidden="true" />
                <span>Property Address</span>
              </p>
              <address className="not-italic leading-relaxed pl-5.5">
                {HOTEL_INFO.addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>

            <div className="space-y-3 pt-2 border-t border-[#EFECE3]">
              <div>
                <p className="text-xs font-medium text-[#4D5D53] mb-1.5">
                  Primary Reservation Channel
                </p>
                <a
                  href={buildWhatsAppBookingUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#128C7E] hover:bg-[#0E7266] text-white text-sm font-medium px-5 py-2.5 transition-colors"
                >
                  <WhatsAppIcon className="w-4 h-4" />
                  <span>WhatsApp Booking</span>
                </a>
              </div>

              <div>
                <p className="text-xs font-medium text-[#4D5D53] mb-1.5">
                  Reservation Email
                </p>
                <a
                  href={`mailto:${HOTEL_INFO.email}`}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-[#D8D3C6] bg-[#FAF8F3] hover:bg-[#EFECE3] text-[#18221D] text-xs sm:text-sm font-medium px-4 py-2.5 transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#1B4D3E] shrink-0" aria-hidden="true" />
                  <span>{HOTEL_INFO.email}</span>
                </a>
              </div>

              <div className="pt-1 flex flex-wrap gap-2.5">
                <a
                  href={HOTEL_INFO.mapsShareLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#1B4D3E] hover:bg-[#143A2E] text-white text-xs font-medium px-4 py-2.5 transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Get Directions</span>
                  <ExternalLink className="w-3 h-3 opacity-80" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>

          <section className="rounded-2xl bg-white border border-[#E2DFD5] p-6 space-y-3">
            <h2 className="text-lg font-serif text-[#18221D]">Nearby Highlights</h2>
            <ul className="space-y-2 text-xs text-[#3B4B42] tabular-nums">
              {TOURIST_DESTINATIONS.slice(0, 5).map((d) => (
                <li key={d.slug} className="flex items-center justify-between gap-2">
                  <Link to={`/nearby-places/${d.slug}`} className="hover:text-[#1B4D3E] hover:underline">
                    {d.name}
                  </Link>
                  <span className="text-[#526258] shrink-0">{d.travelTimeEstimate}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/nearby-places"
              className="inline-block text-xs font-medium text-[#1B4D3E] hover:underline pt-1"
            >
              View all 15 nearby tourist places &rarr;
            </Link>
          </section>
        </div>

        {/* Contact Enquiry Form & Interactive Map */}
        <div className="lg:col-span-7 space-y-6">
          <section className="rounded-2xl bg-white border border-[#E2DFD5] p-6 space-y-4">
            <h2 className="text-xl font-serif text-[#18221D]">Send a Stay or General Enquiry</h2>
            <p className="text-xs text-[#4D5D53]">
              Complete this form to prepare a structured message for our reservation desk via WhatsApp Booking or email.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Honeypot anti-spam field */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="block text-xs font-medium text-[#4D5D53] mb-1">
                    Full Name *
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full min-h-[44px] rounded-xl border border-[#D8D3C6] bg-[#FAF8F3] px-3 text-sm text-[#18221D]"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs font-medium text-[#4D5D53] mb-1">
                    Email Address (Optional)
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full min-h-[44px] rounded-xl border border-[#D8D3C6] bg-[#FAF8F3] px-3 text-sm text-[#18221D]"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="block">
                  <span className="block text-xs font-medium text-[#4D5D53] mb-1">
                    Check-in Date
                  </span>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="w-full min-h-[44px] rounded-xl border border-[#D8D3C6] bg-[#FAF8F3] px-3 text-sm text-[#18221D] tabular-nums"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs font-medium text-[#4D5D53] mb-1">
                    Check-out Date
                  </span>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="w-full min-h-[44px] rounded-xl border border-[#D8D3C6] bg-[#FAF8F3] px-3 text-sm text-[#18221D] tabular-nums"
                  />
                </label>

                <label className="block">
                  <span className="block text-xs font-medium text-[#4D5D53] mb-1">
                    Guests
                  </span>
                  <input
                    type="text"
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    placeholder="e.g. 2 Adults, 1 Child"
                    className="w-full min-h-[44px] rounded-xl border border-[#D8D3C6] bg-[#FAF8F3] px-3 text-sm text-[#18221D]"
                  />
                </label>
              </div>

              <label className="block">
                <span className="block text-xs font-medium text-[#4D5D53] mb-1">
                  Enquiry Message
                </span>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share room preferences, AC request, breakfast questions, or arrival details..."
                  className="w-full rounded-xl border border-[#D8D3C6] bg-[#FAF8F3] p-3 text-sm text-[#18221D]"
                />
              </label>

              {error && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800"
                >
                  <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B4D3E] hover:bg-[#143A2E] text-white text-sm font-medium px-6 py-2.5 transition-colors cursor-pointer"
              >
                <span>Prepare Reservation Enquiry</span>
              </button>

              {preparedWhatsApp && (
                <div className="rounded-xl border border-[#C6D6CC] bg-[#F2F6F3] p-4 space-y-3">
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-[#1B4D3E] shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-xs text-[#2D3E34] leading-relaxed">
                      Your enquiry is ready. Send it via WhatsApp Booking for our fastest response, or email our reservation desk directly.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={preparedWhatsApp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[42px] inline-flex items-center gap-2 rounded-xl bg-[#128C7E] hover:bg-[#0E7266] text-white text-xs font-medium px-4 py-2"
                    >
                      <WhatsAppIcon className="w-4 h-4" />
                      <span>WhatsApp Booking</span>
                    </a>
                    <a
                      href={`mailto:${HOTEL_INFO.email}?subject=${encodeURIComponent(
                        `Reservation Enquiry from ${name}`
                      )}&body=${encodeURIComponent(
                        `Name: ${name}\nEmail: ${email || 'Not provided'}\nDates: ${checkIn || 'Flexible'} to ${checkOut || 'Flexible'}\nGuests: ${guests}\nMessage: ${message}`
                      )}`}
                      className="min-h-[42px] inline-flex items-center gap-2 rounded-xl border border-[#D8D3C6] bg-white text-xs font-medium text-[#18221D] px-4 py-2"
                    >
                      <Mail className="w-4 h-4 text-[#1B4D3E]" aria-hidden="true" />
                      <span>Open Email Draft</span>
                    </a>
                  </div>
                </div>
              )}
            </form>
          </section>

          <section className="rounded-2xl bg-white border border-[#E2DFD5] p-5 space-y-3">
            <h2 className="text-lg font-serif text-[#18221D]">Interactive Map</h2>
            <div className="rounded-xl overflow-hidden border border-[#E2DFD5] h-72">
              <iframe
                title="Hills and Valley Resorts – Jungle Villa Interactive Map"
                src={HOTEL_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full border-0"
              />
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
