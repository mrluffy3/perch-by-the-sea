import React from 'react';
import { Calendar, Users, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Hero({ siteStore, searchState, onSearchChange, onSearchSubmit }) {
  return (
    <section className="relative min-h-[85vh] sm:min-h-[92vh] flex flex-col justify-between overflow-hidden bg-teal-900 text-white">
      {/* Background Image with Gradient Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src={siteStore.media.hero}
          alt="Perch by the Sea - Beachfront Homestay in Adikadalayi, Kannur"
          className="w-full h-full object-cover object-center scale-105 transition-all duration-700"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1600&q=80';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-teal-950 via-teal-950/60 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-teal-950/80 via-transparent to-teal-950/40"></div>
      </div>

      {/* Hero Narrative Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-24 pb-6 sm:pb-8 my-auto text-center">
        {/* Verified Rating Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-sand-100 text-xs sm:text-sm font-medium mb-6 shadow-sm">
          <span className="flex text-amber-300 text-xs">★★★★★</span>
          <span className="font-semibold text-white">9.6 / 10 Exceptional</span>
          <span className="hidden sm:inline text-sand-300">• Verified Beachfront Homestay in Kannur</span>
        </div>

        {/* Main Headline */}
        <h1 className="font-serif text-2xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-sand-50 max-w-4xl mx-auto leading-[1.12]">
          Wake up to the rhythm of the Arabian Sea
        </h1>

        {/* Subtitle */}
        <p className="mt-4 sm:mt-6 text-sm sm:text-lg lg:text-xl text-sand-200 font-light max-w-2xl mx-auto leading-relaxed px-2">
          An intimate beachfront homestay & authentic Malabar bed-and-breakfast in Adikadalayi, Kannur. Step directly from your verandah onto serene golden sands.
        </p>
      </div>

      {/* Floating Availability Search Bar */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-12 w-full">
        <div className="bg-white/95 backdrop-blur-lg rounded-3xl p-4 sm:p-7 shadow-2xl border border-white/40 text-charcoal overflow-hidden">
          <form onSubmit={onSearchSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            {/* Check-in Date */}
            <div className="min-w-0">
              <label htmlFor="search-checkin" className="block text-xs font-bold uppercase tracking-wider text-charcoal-muted mb-1.5 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-teal" /> Check-in Date
              </label>
              <input
                type="date"
                id="search-checkin"
                name="checkin"
                value={searchState.checkin}
                onChange={onSearchChange}
                className="w-full min-w-0 max-w-full appearance-none px-3.5 py-3 rounded-xl border border-sand-300 bg-sand-50 text-base sm:text-sm font-semibold text-charcoal focus:ring-2 focus:ring-teal focus:border-teal outline-none transition-all cursor-pointer min-h-[44px]"
                required
              />
            </div>

            {/* Check-out Date */}
            <div className="min-w-0">
              <label htmlFor="search-checkout" className="block text-xs font-bold uppercase tracking-wider text-charcoal-muted mb-1.5 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-teal" /> Check-out Date
              </label>
              <input
                type="date"
                id="search-checkout"
                name="checkout"
                value={searchState.checkout}
                onChange={onSearchChange}
                className="w-full min-w-0 max-w-full appearance-none px-3.5 py-3 rounded-xl border border-sand-300 bg-sand-50 text-base sm:text-sm font-semibold text-charcoal focus:ring-2 focus:ring-teal focus:border-teal outline-none transition-all cursor-pointer min-h-[44px]"
                required
              />
            </div>

            {/* Guests Count */}
            <div className="min-w-0">
              <label htmlFor="search-guests" className="block text-xs font-bold uppercase tracking-wider text-charcoal-muted mb-1.5 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-teal" /> Guests
              </label>
              <select
                id="search-guests"
                name="guests"
                value={searchState.guests}
                onChange={onSearchChange}
                className="w-full min-w-0 max-w-full px-3.5 py-3 rounded-xl border border-sand-300 bg-sand-50 text-base sm:text-sm font-semibold text-charcoal focus:ring-2 focus:ring-teal focus:border-teal outline-none transition-all cursor-pointer min-h-[44px]"
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests (Double)</option>
                <option value="3">3 Guests</option>
                <option value="4">4+ Guests / Family</option>
              </select>
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-teal hover:bg-teal-700 active:scale-[0.99] text-white font-bold text-sm tracking-wide shadow-lg hover:shadow-teal-900/30 transition-all flex items-center justify-center gap-2 group min-h-[44px]"
              >
                <span>Check Availability</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </form>

          {/* Live Ticker Bar Below Inputs */}
          <div className="mt-4 pt-3.5 border-t border-sand-200 flex flex-wrap items-center justify-between text-xs text-charcoal-muted gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal animate-ping"></span>
              <span className="font-bold text-teal text-sm">
                {searchState.nights} Night{searchState.nights > 1 ? 's' : ''} selected • Live Tariffs in INR (₹)
              </span>
            </div>
            <div className="flex items-center gap-4 text-[11px] sm:text-xs">
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Direct Beachfront
              </span>
              <span className="flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Free Kerala Breakfast
              </span>
              <span className="hidden sm:flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Best Price Guarantee
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
