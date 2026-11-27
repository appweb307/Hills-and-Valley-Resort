import fs from 'node:fs';
import path from 'node:path';

const rawSiteUrl = (process.env.VITE_SITE_URL || process.env.APP_URL || 'https://example.com').replace(
  /\/+$/,
  ''
);

const staticRoutes = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/about', priority: '0.8', changefreq: 'monthly' },
  { path: '/rooms', priority: '0.9', changefreq: 'weekly' },
  { path: '/rooms/standard-non-ac-retreat', priority: '0.8', changefreq: 'weekly' },
  { path: '/rooms/air-conditioned-comfort-room', priority: '0.8', changefreq: 'weekly' },
  { path: '/rooms/family-jungle-villa-stay', priority: '0.8', changefreq: 'weekly' },
  { path: '/rooms/jungle-cottage-villa-enquiry', priority: '0.8', changefreq: 'weekly' },
  { path: '/amenities', priority: '0.8', changefreq: 'monthly' },
  { path: '/restaurant', priority: '0.8', changefreq: 'monthly' },
  { path: '/activities', priority: '0.8', changefreq: 'monthly' },
  { path: '/nearby-places', priority: '0.9', changefreq: 'weekly' },
  { path: '/nearby-places/tribal-museum-araku', priority: '0.7', changefreq: 'monthly' },
  { path: '/nearby-places/padmapuram-gardens', priority: '0.7', changefreq: 'monthly' },
  { path: '/nearby-places/chaparai-water-cascade', priority: '0.7', changefreq: 'monthly' },
  { path: '/nearby-places/araku-valley', priority: '0.7', changefreq: 'monthly' },
  { path: '/nearby-places/coffee-museum', priority: '0.7', changefreq: 'monthly' },
  { path: '/nearby-places/araku-pinery', priority: '0.7', changefreq: 'monthly' },
  { path: '/nearby-places/galikonda-view-point', priority: '0.7', changefreq: 'monthly' },
  { path: '/nearby-places/madagada-sunrise-view-point', priority: '0.7', changefreq: 'monthly' },
  { path: '/nearby-places/rana-jilleda-waterfalls', priority: '0.7', changefreq: 'monthly' },
  { path: '/nearby-places/borra-caves', priority: '0.7', changefreq: 'monthly' },
  { path: '/nearby-places/katiki-waterfalls', priority: '0.7', changefreq: 'monthly' },
  { path: '/nearby-places/ananthagiri-waterfalls', priority: '0.7', changefreq: 'monthly' },
  { path: '/nearby-places/thatiguda-waterfall', priority: '0.7', changefreq: 'monthly' },
  { path: '/nearby-places/araku-valley-view-point', priority: '0.7', changefreq: 'monthly' },
  { path: '/nearby-places/giri-grama-darshini', priority: '0.7', changefreq: 'monthly' },
  { path: '/araku-travel-guide', priority: '0.9', changefreq: 'monthly' },
  { path: '/gallery', priority: '0.7', changefreq: 'monthly' },
  { path: '/contact', priority: '0.9', changefreq: 'monthly' },
  { path: '/faq', priority: '0.8', changefreq: 'monthly' },
  { path: '/privacy-policy', priority: '0.4', changefreq: 'yearly' },
  { path: '/terms-and-conditions', priority: '0.4', changefreq: 'yearly' },
  { path: '/booking-policy', priority: '0.4', changefreq: 'yearly' },
  { path: '/cancellation-policy', priority: '0.4', changefreq: 'yearly' },
  { path: '/refund-policy', priority: '0.4', changefreq: 'yearly' },
];

const today = new Date().toISOString().split('T')[0];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticRoutes
  .map(
    (route) => `  <url>
    <loc>${rawSiteUrl}${route.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${rawSiteUrl}/sitemap.xml
`;

const publicDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(publicDir, { recursive: true });
fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');

console.log(`Generated public/sitemap.xml (${staticRoutes.length} URLs) and public/robots.txt for ${rawSiteUrl}`);
