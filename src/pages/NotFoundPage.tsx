import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BedDouble, MapPin } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';

export function NotFoundPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20 text-center space-y-5">
      <SeoHead
        title="Page Not Found (404) | Hills and Valley Resorts – Jungle Villa"
        description="The page you requested could not be found on Hills and Valley Resorts – Jungle Villa."
        path="/404"
        noindex
      />
      <p className="text-xs font-medium text-[#246350] tabular-nums">404</p>
      <h1 className="text-3xl sm:text-4xl font-serif text-[#18221D]">
        This Trail Could Not Be Found
      </h1>
      <p className="text-sm text-[#4D5D53] max-w-md mx-auto leading-relaxed">
        The link you followed may have moved. Return to our homepage or browse rooms and Araku tourist guides below.
      </p>
      <div className="pt-2 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#1B4D3E] text-white text-sm font-medium px-5 py-2.5"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/rooms"
          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-[#D8D3C6] bg-white text-[#18221D] text-sm font-medium px-4 py-2.5"
        >
          <BedDouble className="w-4 h-4 text-[#1B4D3E]" aria-hidden="true" />
          <span>Rooms</span>
        </Link>
        <Link
          to="/nearby-places"
          className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-[#D8D3C6] bg-white text-[#18221D] text-sm font-medium px-4 py-2.5"
        >
          <MapPin className="w-4 h-4 text-[#1B4D3E]" aria-hidden="true" />
          <span>Nearby Places</span>
        </Link>
      </div>
    </div>
  );
}
