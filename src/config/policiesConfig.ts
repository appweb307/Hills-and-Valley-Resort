export interface PolicySection {
  heading: string;
  body: string[];
}

export interface PolicyDocument {
  slug: string;
  path: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  confirmationNotice: string;
  sections: PolicySection[];
}

export const POLICY_DOCUMENTS: PolicyDocument[] = [
  {
    slug: 'privacy-policy',
    path: '/privacy-policy',
    title: 'Privacy Policy',
    seoTitle: 'Privacy Policy | Hills and Valley Resorts – Jungle Villa',
    seoDescription:
      'Read how Hills and Valley Resorts – Jungle Villa handles enquiry details submitted via WhatsApp, email, or live chat.',
    confirmationNotice:
      'Template Notice: Review and customize with legal counsel or property management before final custom-domain launch.',
    sections: [
      {
        heading: '1. Information You Share During Enquiries',
        body: [
          'This website is designed as an informational and reservation-enquiry platform for Hills and Valley Resorts – Jungle Villa. We do not process online card payments or store sensitive payment credentials on this website.',
          'When you prepare a WhatsApp Booking enquiry or email reservation request, details such as your name, preferred stay dates, guest count, and special requirements are composed on your device so you can send them directly through your chosen messaging or email client.',
        ],
      },
      {
        heading: '2. Third-Party Services (WhatsApp, Tawk.to, Google Maps)',
        body: [
          'When you interact with WhatsApp Booking, Tawk.to Live Chat, or embedded Google Maps directions, your interaction is governed by the respective privacy policies of WhatsApp, Tawk.to, and Google.',
          'Optional privacy-conscious analytics (such as Google Analytics 4, when configured by the site administrator) may collect aggregated page-visit metrics without collecting personal booking secrets.',
        ],
      },
      {
        heading: '3. Data Retention & Contact',
        body: [
          'For questions about reservation correspondence or to request deletion of email enquiry history, contact support.reservation.desk@gmail.com.',
        ],
      },
    ],
  },
  {
    slug: 'terms-and-conditions',
    path: '/terms-and-conditions',
    title: 'Terms & Conditions',
    seoTitle: 'Terms & Conditions | Hills and Valley Resorts – Jungle Villa',
    seoDescription:
      'Website terms of use, enquiry disclaimers, and travel estimate notices for Hills and Valley Resorts – Jungle Villa in Araku.',
    confirmationNotice:
      'Confirmation Required: Property-specific house rules and statutory terms should be confirmed by Hills and Valley Resorts – Jungle Villa management.',
    sections: [
      {
        heading: '1. Enquiry-Based Website Usage',
        body: [
          'Information presented on this website—including room descriptions, listed facilities, and nearby destination guides—is provided for general travel planning. Submitting a WhatsApp or email form constitutes a booking enquiry and does not automatically confirm a room reservation.',
        ],
      },
      {
        heading: '2. Travel Time & Attraction Disclaimers',
        body: [
          'Approximate travel times to Araku Valley attractions (such as Tribal Museum Araku, Borra Caves, Padmapuram Gardens, and nearby waterfalls) are reference estimates only. Traffic, ghat road maintenance, monsoon weather, and local operating schedules may change travel duration or attraction access without notice.',
        ],
      },
      {
        heading: '3. Independent Local Attractions',
        body: [
          'Public viewpoints, waterfalls, museums, and cultural parks in the Araku region are operated independently of the resort. Guests visit outdoor sites at their own discretion and are advised to follow posted local safety signage.',
        ],
      },
    ],
  },
  {
    slug: 'booking-policy',
    path: '/booking-policy',
    title: 'Booking Policy',
    seoTitle: 'Booking Policy | Hills and Valley Resorts – Jungle Villa',
    seoDescription:
      'How room enquiries, tariff quotes, and reservation confirmations work at Hills and Valley Resorts – Jungle Villa.',
    confirmationNotice:
      'Requires Resort Confirmation: Exact advance payment percentages, ID requirements, and check-in/out timings are confirmed in writing by the reservation desk at the time of booking.',
    sections: [
      {
        heading: '1. How Reservations Are Processed',
        body: [
          'All bookings begin as an availability and tariff enquiry via WhatsApp Booking or email (support.reservation.desk@gmail.com). No room is held or guaranteed until the reservation desk issues explicit confirmation.',
        ],
      },
      {
        heading: '2. Room Category & Facility Verification',
        body: [
          'Features such as air conditioning, refrigerator, minibar, coffee maker, and breakfast inclusion vary by room allocation and package. Guests are encouraged to review their written confirmation carefully before arrival.',
        ],
      },
      {
        heading: '3. Guest Identification & Check-In Timings',
        body: [
          'Standard government-issued photo identification is typically required for all adult guests upon check-in as per Indian hospitality regulations. Please confirm exact check-in and check-out hours with the reservation desk prior to travel.',
        ],
      },
    ],
  },
  {
    slug: 'cancellation-policy',
    path: '/cancellation-policy',
    title: 'Cancellation Policy',
    seoTitle: 'Cancellation Policy | Hills and Valley Resorts – Jungle Villa',
    seoDescription:
      'Editable cancellation policy template requiring confirmation from Hills and Valley Resorts – Jungle Villa prior to booking.',
    confirmationNotice:
      'Resort Confirmation Required: Hills and Valley Resorts – Jungle Villa has not published fixed cancellation cut-off windows on this template. Always obtain the written cancellation terms from the reservation desk when confirming your stay.',
    sections: [
      {
        heading: '1. Confirmation of Applicable Cancellation Rules',
        body: [
          'Cancellation terms may vary depending on travel season (peak winter holidays, long weekends, monsoon dates), room category, and group size.',
          'Before completing any advance transfer or confirming a reservation, guests will receive the exact applicable cancellation window directly from the reservation desk via WhatsApp Booking or email.',
        ],
      },
      {
        heading: '2. Requesting Date Changes or Cancellations',
        body: [
          'To modify or cancel a confirmed reservation, notify the reservation desk as early as possible through WhatsApp Booking or by emailing support.reservation.desk@gmail.com with your booking reference and guest name.',
        ],
      },
    ],
  },
  {
    slug: 'refund-policy',
    path: '/refund-policy',
    title: 'Refund Policy',
    seoTitle: 'Refund Policy | Hills and Valley Resorts – Jungle Villa',
    seoDescription:
      'Editable refund policy guidance requiring direct property confirmation for Hills and Valley Resorts – Jungle Villa.',
    confirmationNotice:
      'Resort Confirmation Required: Specific refund eligibility, deductions, and processing timelines must be confirmed directly with Hills and Valley Resorts – Jungle Villa management at the time of booking.',
    sections: [
      {
        heading: '1. Refund Eligibility & Terms',
        body: [
          'Because this website does not collect payments online, any applicable deposits or advance payments are coordinated directly with the property.',
          'Refund eligibility for cancellations, early departures, or weather-related rescheduling is governed strictly by the written confirmation terms issued by the reservation desk for your specific booking.',
        ],
      },
      {
        heading: '2. Refund Support Contact',
        body: [
          'For questions regarding a confirmed reservation adjustment or refund status, please email support.reservation.desk@gmail.com or message the reservation desk via WhatsApp Booking.',
        ],
      },
    ],
  },
];
