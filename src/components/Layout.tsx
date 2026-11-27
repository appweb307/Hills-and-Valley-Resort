import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Home,
  BedDouble,
  MapPin,
  Compass,
  Mail,
  ExternalLink,
} from 'lucide-react';
import { ALL_PAGE_LINKS, HOTEL_INFO, buildWhatsAppBookingUrl } from '../config/siteConfig';
import { WhatsAppIcon } from './WhatsAppIcon';
import { RoomEnquiryModal } from './RoomEnquiryModal';

export function Layout({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const location = useLocation();

  const isActivePath = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F0] text-[#18221D]">
      {/* Top Bar Contract: Single row, 3 zones on desktop; compact 52px bar on mobile */}
      <header className="sticky top-0 z-40 h-[52px] md:h-16 bg-[#FAF8F3]/95 backdrop-blur-md border-b border-[#E2DFD5]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <Link
            to="/"
            className="text-lg md:text-xl font-serif font-semibold tracking-tight text-[#173A2B] whitespace-nowrap shrink-0"
          >
            Hills &amp; Valley
          </Link>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#3B4B42]"
          >
            <NavLink
              to="/rooms"
              className={({ isActive }) =>
                `hover:text-[#173A2B] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                  isActive ? 'text-[#173A2B] border-[#1B4D3E]' : 'border-transparent'
                }`
              }
            >
              Rooms
            </NavLink>
            <NavLink
              to="/restaurant"
              className={({ isActive }) =>
                `hover:text-[#173A2B] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                  isActive ? 'text-[#173A2B] border-[#1B4D3E]' : 'border-transparent'
                }`
              }
            >
              Dining
            </NavLink>
            <NavLink
              to="/nearby-places"
              className={({ isActive }) =>
                `hover:text-[#173A2B] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                  isActive ? 'text-[#173A2B] border-[#1B4D3E]' : 'border-transparent'
                }`
              }
            >
              Nearby Places
            </NavLink>
            <NavLink
              to="/araku-travel-guide"
              className={({ isActive }) =>
                `hover:text-[#173A2B] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                  isActive ? 'text-[#173A2B] border-[#1B4D3E]' : 'border-transparent'
                }`
              }
            >
              Araku Guide
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `hover:text-[#173A2B] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 ${
                  isActive ? 'text-[#173A2B] border-[#1B4D3E]' : 'border-transparent'
                }`
              }
            >
              Contact
            </NavLink>
          </nav>

          {/* Zone 3: 1 primary CTA on desktop + Menu trigger on mobile */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={buildWhatsAppBookingUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#1B4D3E] hover:bg-[#143A2E] text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <WhatsAppIcon className="w-4 h-4" />
              <span>WhatsApp Booking</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open site menu"
              className="md:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-[#173A2B] hover:bg-[#EFECE3] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Secondary Quiet Sub-Nav Strip for Desktop Discovery (non-sticky, zero clutter) */}
      <div className="hidden lg:block bg-[#F1EFE7] border-b border-[#E2DFD5]">
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center justify-between text-xs text-[#4D5D53]">
          <div className="flex items-center gap-5">
            <Link to="/about" className="hover:text-[#173A2B] whitespace-nowrap">
              About Us
            </Link>
            <Link to="/amenities" className="hover:text-[#173A2B] whitespace-nowrap">
              Amenities &amp; Facilities
            </Link>
            <Link to="/activities" className="hover:text-[#173A2B] whitespace-nowrap">
              Activities &amp; Experiences
            </Link>
            <Link to="/gallery" className="hover:text-[#173A2B] whitespace-nowrap">
              Photo Gallery
            </Link>
            <Link to="/faq" className="hover:text-[#173A2B] whitespace-nowrap">
              FAQ
            </Link>
          </div>
          <span className="tabular-nums text-[#3B4B42]">
            {HOTEL_INFO.category} · {HOTEL_INFO.rating}/{HOTEL_INFO.ratingScale} Google Rating · {HOTEL_INFO.reviewCountCompact}
          </span>
        </div>
      </div>

      {/* Slide-out Mobile Navigation Drawer covering all 12+ pages */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation menu"
        >
          <div className="w-full max-w-xs bg-[#FAF8F3] h-full overflow-y-auto p-5 flex flex-col justify-between border-l border-[#E2DFD5]">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E2DFD5]">
                <span className="font-serif text-lg font-semibold text-[#173A2B]">
                  {HOTEL_INFO.name}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close site menu"
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-[#18221D] hover:bg-[#EFECE3]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="mt-4 space-y-1">
                {ALL_PAGE_LINKS.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActivePath(item.path)
                        ? 'bg-[#1B4D3E] text-white'
                        : 'text-[#18221D] hover:bg-[#EFECE3]'
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="mt-6 pt-4 border-t border-[#E2DFD5] space-y-2.5">
              <a
                href={buildWhatsAppBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#128C7E] text-white text-sm font-medium px-4 py-2.5"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Booking</span>
              </a>
              <a
                href={`mailto:${HOTEL_INFO.email}`}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-[#D8D3C6] bg-white text-[#18221D] text-xs font-medium px-4 py-2.5"
              >
                <Mail className="w-4 h-4 text-[#1B4D3E]" aria-hidden="true" />
                <span>{HOTEL_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 pb-20 md:pb-0">{children}</main>

      {/* Floating WhatsApp Icon (Left-aligned to prevent any overlap with Tawk.to bottom-right launcher) */}
      <a
        href={buildWhatsAppBookingUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Booking"
        className="fixed left-4 bottom-16 md:bottom-6 z-30 inline-flex items-center gap-2 rounded-full bg-[#128C7E] hover:bg-[#0E7266] text-white shadow-lg px-3.5 py-2.5 min-h-[44px] transition-transform active:scale-[0.97]"
      >
        <WhatsAppIcon className="w-5 h-5 shrink-0" />
        <span className="text-xs font-semibold whitespace-nowrap hidden sm:inline">
          WhatsApp Booking
        </span>
      </a>

      {/* Mobile Bottom Navigation Bar (56px height, keeping total sticky <= 108px / <13% of mobile viewport) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 bg-[#FAF8F3]/95 backdrop-blur-md border-t border-[#E2DFD5] grid grid-cols-5 items-center"
      >
        <Link
          to="/"
          className={`flex flex-col items-center justify-center h-full text-[10px] font-medium ${
            location.pathname === '/' ? 'text-[#1B4D3E]' : 'text-[#526258]'
          }`}
        >
          <Home className="w-5 h-5 mb-0.5" aria-hidden="true" />
          <span>Home</span>
        </Link>
        <Link
          to="/rooms"
          className={`flex flex-col items-center justify-center h-full text-[10px] font-medium ${
            isActivePath('/rooms') ? 'text-[#1B4D3E]' : 'text-[#526258]'
          }`}
        >
          <BedDouble className="w-5 h-5 mb-0.5" aria-hidden="true" />
          <span>Rooms</span>
        </Link>
        <Link
          to="/nearby-places"
          className={`flex flex-col items-center justify-center h-full text-[10px] font-medium ${
            isActivePath('/nearby-places') ? 'text-[#1B4D3E]' : 'text-[#526258]'
          }`}
        >
          <MapPin className="w-5 h-5 mb-0.5" aria-hidden="true" />
          <span>Places</span>
        </Link>
        <Link
          to="/araku-travel-guide"
          className={`flex flex-col items-center justify-center h-full text-[10px] font-medium ${
            isActivePath('/araku-travel-guide') ? 'text-[#1B4D3E]' : 'text-[#526258]'
          }`}
        >
          <Compass className="w-5 h-5 mb-0.5" aria-hidden="true" />
          <span>Guide</span>
        </Link>
        <button
          type="button"
          onClick={() => setBookingModalOpen(true)}
          className="flex flex-col items-center justify-center h-full text-[10px] font-semibold text-[#128C7E] cursor-pointer"
        >
          <WhatsAppIcon className="w-5 h-5 mb-0.5" />
          <span>Book</span>
        </button>
      </nav>

      {/* Footer */}
      <footer className="bg-[#173A2B] text-[#E8E5DB] mt-16 pb-20 md:pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-14 pb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 border-b border-white/15">
          <div className="space-y-4">
            <h2 className="font-serif text-xl text-white">{HOTEL_INFO.name}</h2>
            <p className="text-xs text-[#C8D3CB] leading-relaxed">
              {HOTEL_INFO.category} · Rated{' '}
              <span className="tabular-nums font-medium text-white">
                {HOTEL_INFO.rating}/{HOTEL_INFO.ratingScale}
              </span>{' '}
              ({HOTEL_INFO.reviewCountText})
            </p>
            <address className="not-italic text-xs text-[#C8D3CB] leading-relaxed">
              {HOTEL_INFO.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <div className="pt-1 flex flex-wrap gap-2.5">
              <a
                href={buildWhatsAppBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#128C7E] hover:bg-[#0E7266] text-white text-xs font-medium px-4 py-2.5 transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                <span>WhatsApp Booking</span>
              </a>
              <a
                href={HOTEL_INFO.mapsShareLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/25 hover:bg-white/10 text-white text-xs font-medium px-3.5 py-2.5 transition-colors"
              >
                <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Google Maps</span>
                <ExternalLink className="w-3 h-3 opacity-75" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-base text-white mb-4">Resort &amp; Stay</h3>
            <ul className="space-y-2.5 text-xs text-[#C8D3CB]">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/rooms" className="hover:text-white transition-colors">Rooms &amp; Accommodation</Link></li>
              <li><Link to="/amenities" className="hover:text-white transition-colors">Resort Amenities &amp; Facilities</Link></li>
              <li><Link to="/restaurant" className="hover:text-white transition-colors">Restaurant &amp; Dining</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Photo Gallery</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-base text-white mb-4">Explore Araku</h3>
            <ul className="space-y-2.5 text-xs text-[#C8D3CB]">
              <li><Link to="/activities" className="hover:text-white transition-colors">Activities &amp; Experiences</Link></li>
              <li><Link to="/nearby-places" className="hover:text-white transition-colors">Nearby Tourist Places (15 Guides)</Link></li>
              <li><Link to="/araku-travel-guide" className="hover:text-white transition-colors">Araku Travel Guide</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Location &amp; Contact</Link></li>
              <li><Link to="/faq" className="hover:text-white transition-colors">Frequently Asked Questions</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-base text-white mb-4">Reservation Desk &amp; Policies</h3>
            <div className="space-y-3 text-xs text-[#C8D3CB] mb-5">
              <p>
                Reservation Email:{' '}
                <a
                  href={`mailto:${HOTEL_INFO.email}`}
                  className="text-white underline underline-offset-2 hover:text-[#E8E5DB] break-all"
                >
                  {HOTEL_INFO.email}
                </a>
              </p>
              <p>Primary Enquiry: WhatsApp Booking &amp; Live Chat</p>
            </div>
            <ul className="space-y-2 text-xs text-[#C8D3CB]">
              <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="hover:text-white transition-colors">Terms &amp; Conditions</Link></li>
              <li><Link to="/booking-policy" className="hover:text-white transition-colors">Booking Policy</Link></li>
              <li><Link to="/cancellation-policy" className="hover:text-white transition-colors">Cancellation Policy</Link></li>
              <li><Link to="/refund-policy" className="hover:text-white transition-colors">Refund Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#B5C4BA]">
          <p>
            &copy; {new Date().getFullYear()} {HOTEL_INFO.name}. Kantabamsuguda, Araku, Andhra Pradesh.
          </p>
          <p>
            Enquiry-only reservation portal · Bookings confirmed directly by the resort desk.
          </p>
        </div>
      </footer>

      <RoomEnquiryModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
      />
    </div>
  );
}
