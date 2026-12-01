import React from 'react';
import { MapPin, Footprints, Utensils, SunMedium, Car } from 'lucide-react';

export default function Story({ siteStore }) {
  return (
    <section id="story" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Visual Collage */}
        <div className="lg:col-span-6 relative">
          <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-sand-200">
            <img
              src={siteStore.media.story}
              alt="Perch by the Sea Verandah Sit-out facing Adikadalayi Beach"
              className="w-full h-[320px] sm:h-[420px] object-cover hover:scale-105 transition-transform duration-700"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&q=80';
              }}
            />
            <div className="absolute bottom-4 left-4 bg-teal/90 backdrop-blur-md text-white text-xs px-3.5 py-1.5 rounded-full font-medium flex items-center gap-1.5 shadow-sm">
              <MapPin className="w-3.5 h-3.5 text-amber-300" /> Adikadalayi Beachfront, Kannur
            </div>
          </div>

          {/* Overlapping Accent Card (Visible on sm+) */}
          <div className="hidden sm:block absolute -bottom-6 -right-4 z-20 w-52 sm:w-56 rounded-2xl overflow-hidden shadow-xl border-4 border-white transform rotate-2 hover:rotate-0 transition-transform bg-white">
            <img
              src="https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/521961487.jpg?k=40e3b552bf97e4512b7a1693ce6448c99147fd08033b80732d48d8eb71fc4606&o="
              alt="Kannur Sunset Beach View"
              className="w-full h-32 sm:h-36 object-cover"
              onError={(e) => {
                e.target.src = 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=600&q=80';
              }}
            />
            <div className="p-2.5 text-center">
              <p className="text-[11px] font-bold text-teal">0m to Shoreline</p>
              <p className="text-[10px] text-charcoal-muted">Private beach gate access</p>
            </div>
          </div>

          <div className="absolute -top-6 -left-6 w-64 h-64 bg-teal-100 rounded-full filter blur-3xl -z-10 opacity-60"></div>
        </div>

        {/* Narrative & Highlights */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-laterite">Authentic Malabar Hospitality</span>
            <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-charcoal tracking-tight mt-2 leading-[1.2]">
              Where time slows down to the ocean tide
            </h2>
          </div>

          <p className="text-charcoal-muted text-sm sm:text-base lg:text-lg leading-relaxed">
            Tucked away along the quiet coastal stretch of <strong className="text-teal font-semibold">Adikadalayi Beach</strong> in Kannur, <strong className="text-charcoal">Perch by the Sea</strong> is an intimate, family-run beachfront homestay designed for travelers seeking genuine tranquility and warm North Kerala culture.
          </p>

          <p className="text-charcoal-muted text-xs sm:text-sm lg:text-base leading-relaxed">
            Step straight from your bedroom verandah onto the golden sands. Here, mornings begin with the gentle roar of Arabian Sea waves and the fragrance of freshly steamed Malabar Appam. Evenings unfold into breathtaking fiery sunsets as local wooden fishing boats sail across the horizon.
          </p>

          {/* 4 Feature Chips */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-white border border-sand-300 shadow-sm space-y-1.5 hover:border-teal transition-colors">
              <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal flex items-center justify-center">
                <Footprints className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-sm text-charcoal">Direct Beachfront</h4>
              <p className="text-xs text-charcoal-muted">Private gate opening directly onto Adikadalayi Beach sands.</p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-sand-300 shadow-sm space-y-1.5 hover:border-teal transition-colors">
              <div className="w-8 h-8 rounded-xl bg-laterite-50 text-laterite flex items-center justify-center">
                <Utensils className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-sm text-charcoal">Kerala B&B Breakfast</h4>
              <p className="text-xs text-charcoal-muted">Complimentary homemade Appam, Stew, Puttu & fresh fruits.</p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-sand-300 shadow-sm space-y-1.5 hover:border-teal transition-colors">
              <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal flex items-center justify-center">
                <SunMedium className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-sm text-charcoal">Panoramic Verandahs</h4>
              <p className="text-xs text-charcoal-muted">Relax on cane chairs overlooking the Arabian Sea sunsets.</p>
            </div>

            <div className="p-4 rounded-2xl bg-white border border-sand-300 shadow-sm space-y-1.5 hover:border-teal transition-colors">
              <div className="w-8 h-8 rounded-xl bg-laterite-50 text-laterite flex items-center justify-center">
                <Car className="w-4 h-4" />
              </div>
              <h4 className="font-bold text-sm text-charcoal">Sightseeing & Cabs</h4>
              <p className="text-xs text-charcoal-muted">Assistance with Theyyam ritual schedules & airport cabs.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
