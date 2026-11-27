# Hills and Valley Resorts – Jungle Villa

Production-ready, mobile-first resort booking enquiry website for **Hills and Valley Resorts – Jungle Villa** (3-Star Resort Hotel in Kantabamsuguda, Araku region, Andhra Pradesh, India).

## Official Property Details

- **Property Name:** Hills and Valley Resorts – Jungle Villa
- **Category:** 3-Star Resort Hotel (4.3 / 5 Google Rating · ~1.4K Reviews)
- **Address:** Near Jyothi Cinema Theatre, Araku - Visakhapatnam Road, Kantabamsuguda, Andhra Pradesh 531149, India
- **Primary Reservation Channel:** WhatsApp Booking (outbound enquiry flow)
- **Reservation Email:** `support.reservation.desk@gmail.com`

## Pages Included

1. **Home** (`/`) – Hero, booking availability enquiry widget, featured stays, amenities, dining, Araku highlights, map & FAQ
2. **About Us** (`/about`) – Original resort story and Kantabamsuguda location overview
3. **Rooms & Accommodation** (`/rooms`, `/rooms/:slug`) – Inquiry-first accommodation categories with multi-photo previews and WhatsApp enquiry modal
4. **Resort Amenities & Facilities** (`/amenities`) – 8 structured categories aligned with verified Google Hotels listings
5. **Restaurant & Dining** (`/restaurant`) – On-site dining, room service, breakfast note, and WhatsApp enquiry
6. **Activities & Experiences** (`/activities`) – 12 Araku Valley experiences distinguishing resort hospitality from independent local attractions
7. **Nearby Tourist Places** (`/nearby-places`, `/nearby-places/:slug`) – Interactive map explorer and 15 destination guides with approximate travel times and Google Maps directions
8. **Araku Travel Guide** (`/araku-travel-guide`) – Editorial valley guide and multi-day itinerary groupings
9. **Gallery** (`/gallery`) – Filterable photo showcase with modal lightbox
10. **Location & Contact** (`/contact`) – Official address, Google Maps embed & directions, email link, WhatsApp Booking, and validated enquiry form
11. **FAQ** (`/faq`) – 12 comprehensive guest FAQs with `FAQPage` JSON-LD
12. **Legal & Policies** (`/privacy-policy`, `/terms-and-conditions`, `/booking-policy`, `/cancellation-policy`, `/refund-policy`)
13. **404 Page** (`*`) – Clean recovery page

## Centralized Configuration

Update all resort info, domain settings, room verification flags, amenities, and destinations from `src/config/`:

- `src/config/siteConfig.ts` – `SITE_URL_CONFIG`, `HOTEL_INFO`, WhatsApp enquiry builder, media paths
- `src/config/roomsConfig.ts` – Published inquiry categories + isolated `UNVERIFIED_LOVABLE_IMPORT_DRAFT` (kept unpublished until tariffs/categories are confirmed by resort management)
- `src/config/amenitiesConfig.ts` – 8 amenity categories
- `src/config/destinationsConfig.ts` – 15 Araku destinations & travel-time disclaimers
- `src/config/activitiesConfig.ts` – 12 regional activities
- `src/config/faqConfig.ts` & `src/config/policiesConfig.ts`

## Local Development & Build

```bash
npm install
npm run dev
npm run build
```

Running `npm run build` automatically runs `scripts/generate-seo.mjs` (`prebuild`) to generate `public/sitemap.xml` and `public/robots.txt` using `VITE_SITE_URL`.

## Connecting Your Custom Domain

1. **Set Your Domain Variable:**
   - In `.env` (or GitHub Repository **Settings → Secrets and variables → Actions → Variables**, Vercel, or Netlify):
     ```env
     VITE_SITE_URL="https://www.yourdomain.com"
     ```
   - Re-run `npm run build` so `sitemap.xml`, `robots.txt`, canonical links, and Open Graph URLs automatically reflect your domain.
2. **Configure DNS Records at Your Registrar:**
   - For an apex domain (`yourdomain.com`) on GitHub Pages, add `A` records pointing to GitHub Pages IPs (`185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`) or use your host’s provided `A` / `ALIAS` record.
   - For `www.yourdomain.com`, add a `CNAME` record pointing to `<your-github-username>.github.io` (or your Vercel/Netlify/Cloudflare target).
   - If using GitHub Pages, add a `public/CNAME` file containing your custom domain name.
3. **Enable HTTPS:**
   - Enable **Enforce HTTPS** in GitHub Pages Settings (or automatic SSL in Vercel/Netlify/Cloudflare) once DNS propagates.

## Google Search Console & Analytics Setup

1. Add `VITE_GSC_VERIFICATION="your_token"` in your deployment environment variables (or uncomment the meta tag in `index.html`), then verify ownership in Google Search Console.
2. Submit `https://www.yourdomain.com/sitemap.xml` in Google Search Console → **Sitemaps**.
3. Optionally set `VITE_GA_MEASUREMENT_ID="G-XXXXXXXXXX"` to enable privacy-conscious GA4 tracking (`anonymize_ip: true`).

## Items Requiring Hotel Confirmation Before Publishing Rates

- Exact seasonal room tariffs, GST/tax percentages, and check-in/check-out timings (`src/config/roomsConfig.ts`)
- Confirmation on whether the external catalog (`https://room-category-price-list.lovable.app/`) belongs to this property (currently isolated in `UNVERIFIED_LOVABLE_IMPORT_DRAFT`)
- Property-specific cancellation and refund cut-off windows (`src/config/policiesConfig.ts`)
- Actual property photography to supplement illustrative ambiance previews (`src/config/siteConfig.ts`)
