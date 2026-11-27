import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { FAQ_ITEMS } from '../config/faqConfig';
import { buildWhatsAppBookingUrl, HOTEL_INFO } from '../config/siteConfig';

export function FaqPage() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'FAQ', path: '/faq' },
  ];

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <SeoHead
        title="Frequently Asked Questions | Hills and Valley Resorts – Jungle Villa"
        description="Answers to common guest questions about Hills and Valley Resorts – Jungle Villa in Kantabamsuguda, Araku: location, booking enquiries, rooms, dining, Wi-Fi, parking, and nearby attractions."
        path="/faq"
        breadcrumbs={breadcrumbs}
        extraSchemas={[faqSchema]}
      />
      <Breadcrumbs items={breadcrumbs} />

      <div className="space-y-3 mb-8">
        <p className="text-xs font-medium text-[#246350]">Guest Support</p>
        <h1 className="text-3xl sm:text-4xl font-serif text-[#18221D]">
          Frequently Asked Questions
        </h1>
        <p className="text-sm sm:text-base text-[#3B4B42] leading-relaxed">
          Honest, verified information about staying at Hills and Valley Resorts – Jungle Villa. Where property specifics vary by date or room allocation, our reservation desk confirms details directly before booking.
        </p>
      </div>

      <div className="divide-y divide-[#E2DFD5] rounded-2xl border border-[#E2DFD5] bg-white">
        {FAQ_ITEMS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} className="p-5">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenId(isOpen ? '' : item.id)}
                className="w-full flex items-center justify-between gap-4 text-left text-sm sm:text-base font-medium text-[#18221D] cursor-pointer"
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
                <p className="mt-3 text-xs sm:text-sm text-[#3B4B42] leading-relaxed">
                  {item.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-10 rounded-2xl bg-[#173A2B] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-serif">Still Have a Question?</h2>
          <p className="text-xs text-[#DCE5DF] mt-1">
            Message us on WhatsApp Booking or email {HOTEL_INFO.email}.
          </p>
        </div>
        <a
          href={buildWhatsAppBookingUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#128C7E] hover:bg-[#0E7266] text-white text-xs sm:text-sm font-medium px-5 py-2.5 whitespace-nowrap shrink-0"
        >
          <WhatsAppIcon className="w-4 h-4" />
          <span>WhatsApp Booking</span>
        </a>
      </div>
    </div>
  );
}
