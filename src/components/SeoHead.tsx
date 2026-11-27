import { useEffect } from 'react';
import { HOTEL_INFO, MEDIA_ASSETS, SITE_URL_CONFIG, getSiteUrl } from '../config/siteConfig';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  breadcrumbs?: BreadcrumbItem[];
  extraSchemas?: Record<string, unknown>[];
  ogImage?: string;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoHead({
  title,
  description,
  path,
  noindex = false,
  breadcrumbs,
  extraSchemas = [],
  ogImage,
}: SeoHeadProps) {
  useEffect(() => {
    const baseUrl = getSiteUrl();
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    const canonicalUrl = baseUrl ? `${baseUrl}${normalizedPath}` : normalizedPath;
    const resolvedOgImage = ogImage
      ? baseUrl
        ? `${baseUrl}${ogImage}`
        : ogImage
      : baseUrl
        ? `${baseUrl}${MEDIA_ASSETS.heroVilla.src}`
        : MEDIA_ASSETS.heroVilla.src;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');

    if (SITE_URL_CONFIG.gscVerificationToken) {
      upsertMeta('name', 'google-site-verification', SITE_URL_CONFIG.gscVerificationToken);
    }

    upsertCanonical(canonicalUrl);

    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', HOTEL_INFO.name);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', resolvedOgImage);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', resolvedOgImage);

    // Optional privacy-conscious GA4 placeholder activation when VITE_GA_MEASUREMENT_ID is configured
    if (SITE_URL_CONFIG.gaMeasurementId && !document.getElementById('ga4-script')) {
      const s = document.createElement('script');
      s.id = 'ga4-script';
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(SITE_URL_CONFIG.gaMeasurementId)}`;
      document.head.appendChild(s);

      const inline = document.createElement('script');
      inline.id = 'ga4-inline';
      inline.text = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${SITE_URL_CONFIG.gaMeasurementId}',{anonymize_ip:true});`;
      document.head.appendChild(inline);
    }

    // Build structured JSON-LD graph
    const hotelSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': ['Hotel', 'LocalBusiness'],
      name: HOTEL_INFO.name,
      description:
        '3-Star Resort Hotel in Kantabamsuguda, Araku region, Andhra Pradesh offering nature-surrounded stays, dining, and direct WhatsApp booking enquiries.',
      url: baseUrl || undefined,
      email: HOTEL_INFO.email,
      hasMap: HOTEL_INFO.mapsShareLink,
      image: resolvedOgImage,
      starRating: {
        '@type': 'Rating',
        ratingValue: '3',
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.3',
        bestRating: '5',
        reviewCount: '1400',
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Near Jyothi Cinema Theatre, Araku - Visakhapatnam Road, Kantabamsuguda',
        addressLocality: 'Araku',
        addressRegion: 'Andhra Pradesh',
        postalCode: '531149',
        addressCountry: 'IN',
      },
      amenityFeature: [
        { '@type': 'LocationFeatureSpecification', name: 'Free Wi-Fi', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Free Parking', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Restaurant', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Room Service', value: true },
        { '@type': 'LocationFeatureSpecification', name: '24-Hour Front Desk', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Meeting Rooms', value: true },
        { '@type': 'LocationFeatureSpecification', name: 'Child-Friendly Facilities', value: true },
      ],
    };

    const orgSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: HOTEL_INFO.name,
      url: baseUrl || undefined,
      email: HOTEL_INFO.email,
    };

    const websiteSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: HOTEL_INFO.name,
      url: baseUrl || undefined,
    };

    const schemas: Record<string, unknown>[] = [hotelSchema, orgSchema, websiteSchema];

    if (breadcrumbs && breadcrumbs.length > 0) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: baseUrl ? `${baseUrl}${crumb.path}` : crumb.path,
        })),
      });
    }

    for (const s of extraSchemas) {
      schemas.push(s);
    }

    let ldScript = document.getElementById('dynamic-json-ld') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'dynamic-json-ld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(schemas);
  }, [title, description, path, noindex, breadcrumbs, extraSchemas, ogImage]);

  return null;
}
