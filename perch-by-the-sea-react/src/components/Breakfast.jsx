import React from 'react';
import { UtensilsCrossed, Check } from 'lucide-react';

export default function Breakfast() {
  return (
    <section id="breakfast" className="py-16 sm:py-24 bg-sand-200/40 border-t border-sand-300/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-teal">Complimentary Daily Breakfast</span>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-charcoal tracking-tight mt-1.5 leading-[1.2]">
                Savor Authentic Malabar Morning Delicacies
              </h2>
            </div>

            <p className="text-charcoal-muted text-sm sm:text-base leading-relaxed">
              Every morning at Perch by the Sea is an introduction to cherished North Kerala culinary traditions. Prepared fresh in our homestay kitchen using organic local ingredients, breakfast is served warm on the verandah overlooking the waves.
            </p>

            {/* 4 Specialties */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-white border border-sand-300 shadow-sm flex items-start gap-3">
                <span className="text-2xl">🥞</span>
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-charcoal">Lacy Appam & Stew</h4>
                  <p className="text-xs text-charcoal-muted mt-0.5">Fermented rice hoppers paired with aromatic coconut milk vegetable stew.</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-sand-300 shadow-sm flex items-start gap-3">
                <span className="text-2xl">🥥</span>
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-charcoal">Puttu & Kadala Curry</h4>
                  <p className="text-xs text-charcoal-muted mt-0.5">Steamed rice cylinders with grated coconut and spiced Malabar black chickpea gravy.</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-sand-300 shadow-sm flex items-start gap-3">
                <span className="text-2xl">☕</span>
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-charcoal">Kannur Filter Coffee</h4>
                  <p className="text-xs text-charcoal-muted mt-0.5">Freshly decocted coffee roasted in Kerala, or fresh spiced ginger chai.</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-sand-300 shadow-sm flex items-start gap-3">
                <span className="text-2xl">🍌</span>
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-charcoal">Tropical Coastal Fruits</h4>
                  <p className="text-xs text-charcoal-muted mt-0.5">Sweet local Nendran bananas, tender coconut water, and seasonal papayas.</p>
                </div>
              </div>
            </div>

            {/* Evening Seafood Callout */}
            <div className="p-4 rounded-2xl bg-laterite-50 border border-laterite-200/80 text-xs sm:text-sm text-laterite-700 flex items-center gap-3">
              <UtensilsCrossed className="w-5 h-5 text-laterite shrink-0" />
              <span>
                <strong>Evening Fresh Seafood Dinner:</strong> Fresh catch of the day (Ayala, Karimeen, Kingfish) prepared with Malabar coastal spices upon advance request (₹850/guest).
              </span>
            </div>
          </div>

          {/* Breakfast Imagery */}
          <div className="lg:col-span-6 relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-sand-200">
              <img
                src="https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/362812146.jpg?k=9e593548d6e6aa697c6090150307e1f4c78a915ba581b7ed5a0fee09a7d875fb&o="
                alt="Verandah Ocean Breakfast Setup at Perch by the Sea"
                className="w-full h-[320px] sm:h-[400px] object-cover hover:scale-105 transition-transform duration-700"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80';
                }}
              />
            </div>
            <div className="absolute -bottom-4 -left-4 sm:-bottom-5 sm:-left-5 bg-white p-3 sm:p-4 rounded-2xl shadow-xl border border-sand-300 flex items-center gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-teal text-white flex items-center justify-center font-bold">
                <Check className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-charcoal">100% Homemade</p>
                <p className="text-[10px] sm:text-[11px] text-charcoal-muted">Included with every room stay</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
