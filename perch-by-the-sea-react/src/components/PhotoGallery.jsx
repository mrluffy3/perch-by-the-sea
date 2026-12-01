import React, { useState } from 'react';
import { Camera, Maximize2, MessageCircle } from 'lucide-react';

export default function PhotoGallery({ siteStore, onOpenLightbox }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: `All Photos (${siteStore.gallery?.length || 0})` },
    { id: 'property', label: 'Property & Sea Views' },
    { id: 'room', label: 'Rooms & Suites' },
    { id: 'dining', label: 'Dining & Malabar Food' },
    { id: 'facility', label: 'Homestay & Garden' }
  ];

  const filteredPhotos =
    activeCategory === 'all'
      ? siteStore.gallery || []
      : (siteStore.gallery || []).filter((p) => p.category === activeCategory);

  const getCatLabel = (cat) => {
    switch (cat) {
      case 'property': return 'Sea Views & Beach';
      case 'room': return 'Rooms & Suites';
      case 'dining': return 'Dining & Food';
      case 'facility': return 'Homestay & Garden';
      default: return 'Perch by the Sea';
    }
  };

  const hostWa = siteStore.settings.whatsapp || '919495012345';

  return (
    <section id="gallery" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
        <span className="text-xs font-bold uppercase tracking-widest text-laterite">Certified Property Photography</span>
        <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-charcoal tracking-tight mt-1.5">
          Life at Perch by the Sea
        </h2>
        <p className="text-charcoal-muted text-xs sm:text-base mt-3 leading-relaxed">
          Real unedited moments, sweeping Arabian Sea views, intimate rooms, and verandahs from Agoda & Booking.com (Property ID: 63999257). Tap any photo to view in high-resolution fullscreen.
        </p>

        {/* Filter Pills (Horizontally scrollable on mobile) */}
        <div className="flex overflow-x-auto no-scrollbar items-center justify-start sm:justify-center gap-2 pt-6 pb-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap min-h-[38px] ${
                activeCategory === cat.id
                  ? 'bg-teal text-white shadow-sm'
                  : 'bg-sand-200 text-charcoal hover:bg-sand-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Grid (Responsive 1 col mobile, 2 col tablet, 3-4 col desktop) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
        {filteredPhotos.map((photo, idx) => (
          <div
            key={photo.id || idx}
            onClick={() => onOpenLightbox(photo, idx, filteredPhotos)}
            className="group relative rounded-2xl overflow-hidden bg-sand-200 border border-sand-300/80 shadow-sm hover:shadow-xl transition-all cursor-pointer aspect-[4/3]"
          >
            <img
              src={photo.src}
              alt={photo.title || 'Perch by the Sea Photo'}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80';
              }}
            />
            {/* Hover Caption Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-teal-950/85 via-teal-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
              <span className="self-start text-[10px] font-bold uppercase tracking-wider text-white bg-teal/90 px-2.5 py-1 rounded-full backdrop-blur-md">
                {getCatLabel(photo.category)}
              </span>
              <div className="space-y-1">
                <p className="text-xs sm:text-sm font-semibold text-white leading-tight">{photo.title}</p>
                <span className="text-[10px] text-sand-300 flex items-center gap-1">
                  <Maximize2 className="w-3 h-3" /> View Fullscreen
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Gallery WhatsApp Banner */}
      <div className="mt-10 sm:mt-12 p-6 sm:p-8 rounded-3xl bg-teal-50 border border-teal-200 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
        <div className="flex items-center gap-4 text-left">
          <div className="w-12 h-12 rounded-2xl bg-teal text-white flex items-center justify-center shrink-0 shadow-md">
            <Camera className="w-6 h-6" />
          </div>
          <div>
            <h4 className="font-serif text-base sm:text-lg font-bold text-teal">Looking for live room tour videos?</h4>
            <p className="text-xs sm:text-sm text-charcoal-muted mt-0.5">
              We are happy to share latest beach sunset clips and 360° room walkthroughs on WhatsApp.
            </p>
          </div>
        </div>
        <a
          href={`https://wa.me/${hostWa}?text=Hi!%20Could%20you%20please%20share%20latest%20photos%20and%20videos%20of%20Perch%20by%20the%20Sea?`}
          target="_blank"
          rel="noreferrer"
          className="w-full sm:w-auto shrink-0 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all min-h-[44px]"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Request Videos on WhatsApp</span>
        </a>
      </div>
    </section>
  );
}
