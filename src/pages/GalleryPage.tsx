import React, { useState } from 'react';
import { X, Info } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SafeImage } from '../components/SafeImage';
import { MEDIA_ASSETS } from '../config/siteConfig';

type GalleryCategory =
  | 'All'
  | 'Jungle Villa & Surroundings'
  | 'Room Interiors & Accommodation'
  | 'Restaurant & Dining'
  | 'Araku Valley & Waterfalls';

interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'All'>;
  title: string;
  caption: string;
  src: string;
  alt: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'villa-exterior',
    category: 'Jungle Villa & Surroundings',
    title: 'Jungle Villa Exterior Concept',
    caption: 'Illustrative architectural ambiance nestled amidst Eastern Ghats forest greenery',
    src: MEDIA_ASSETS.heroVilla.src,
    alt: MEDIA_ASSETS.heroVilla.alt,
  },
  {
    id: 'room-teak',
    category: 'Room Interiors & Accommodation',
    title: 'Hillside Bedroom Ambiance',
    caption: 'Illustrative warm timber guest room interior overlooking misty hills',
    src: MEDIA_ASSETS.roomInterior.src,
    alt: MEDIA_ASSETS.roomInterior.alt,
  },
  {
    id: 'dining-breakfast',
    category: 'Restaurant & Dining',
    title: 'Morning Dining & Araku Coffee',
    caption: 'South Indian breakfast and aromatic filter coffee with valley views',
    src: MEDIA_ASSETS.diningTerrace.src,
    alt: MEDIA_ASSETS.diningTerrace.alt,
  },
  {
    id: 'araku-coffee-hills',
    category: 'Araku Valley & Waterfalls',
    title: 'Araku Valley Coffee Slopes',
    caption: 'Destination scenery: terraced shade-grown coffee plantations in Araku Valley',
    src: MEDIA_ASSETS.coffeeValley.src,
    alt: MEDIA_ASSETS.coffeeValley.alt,
  },
  {
    id: 'araku-cascades',
    category: 'Araku Valley & Waterfalls',
    title: 'Eastern Ghats Mountain Cascades',
    caption: 'Destination scenery: forest waterfalls across the Araku and Ananthagiri region',
    src: MEDIA_ASSETS.waterfallScenery.src,
    alt: MEDIA_ASSETS.waterfallScenery.alt,
  },
];

const CATEGORIES: GalleryCategory[] = [
  'All',
  'Jungle Villa & Surroundings',
  'Room Interiors & Accommodation',
  'Restaurant & Dining',
  'Araku Valley & Waterfalls',
];

export function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const visible =
    selectedCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((i) => i.category === selectedCategory);

  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Photo Gallery', path: '/gallery' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 md:py-12">
      <SeoHead
        title="Photo Gallery | Hills and Valley Resorts – Jungle Villa, Araku"
        description="Browse visual previews of Jungle Villa ambiance, room interiors, dining inspiration, and scenic Araku Valley landscapes and waterfalls."
        path="/gallery"
        breadcrumbs={breadcrumbs}
      />
      <Breadcrumbs items={breadcrumbs} />

      <div className="max-w-3xl space-y-3">
        <p className="text-xs font-medium text-[#246350]">Visual Showcase</p>
        <h1 className="text-3xl sm:text-4xl font-serif text-[#18221D]">
          Resort &amp; Araku Valley Gallery
        </h1>
        <p className="text-sm sm:text-base text-[#3B4B42] leading-relaxed">
          Explore illustrative architectural and interior ambiance previews alongside regional photographs of Araku Valley’s coffee hills and waterfalls.
        </p>
      </div>

      <div className="mt-6 rounded-2xl border border-[#C6D6CC] bg-[#F2F6F3] p-4 flex items-start gap-3">
        <Info className="w-5 h-5 text-[#1B4D3E] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="text-xs text-[#2D3E34] leading-relaxed">
          Photo Transparency: Resort ambiance images represent illustrative hillside villa design and regional atmosphere; verified actual property photographs from management can be dropped directly into the central configuration at any time.
        </p>
      </div>

      {/* Interactive Category Filters */}
      <div className="mt-8 flex flex-wrap gap-1.5 p-1.5 bg-[#EFECE3] rounded-xl w-fit">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              selectedCategory === cat
                ? 'bg-white text-[#173A2B] shadow-xs'
                : 'text-[#4D5D53] hover:text-[#18221D]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setLightboxItem(item)}
            className="text-left rounded-2xl bg-white border border-[#E2DFD5] overflow-hidden group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B4D3E]"
          >
            <div className="aspect-[4/3] overflow-hidden bg-[#EFECE3]">
              <SafeImage
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </div>
            <div className="p-4 space-y-1">
              <p className="text-[11px] text-[#246350]">{item.category}</p>
              <h2 className="text-base font-serif text-[#18221D]">{item.title}</h2>
              <p className="text-xs text-[#4D5D53]">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
        >
          <div className="max-w-4xl w-full bg-[#FAF8F3] rounded-2xl overflow-hidden border border-[#E2DFD5]">
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E2DFD5]">
              <div>
                <p className="text-xs text-[#246350]">{lightboxItem.category}</p>
                <h3 className="font-serif text-lg text-[#18221D]">{lightboxItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image preview"
                className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-xl border border-[#D8D3C6] bg-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-black max-h-[70vh] flex items-center justify-center overflow-hidden">
              <SafeImage
                src={lightboxItem.src}
                alt={lightboxItem.alt}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
            <p className="px-5 py-3 text-xs text-[#3B4B42]">{lightboxItem.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
