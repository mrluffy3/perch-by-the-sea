import React from 'react';
import { ShieldCheck, MapPin, Heart, Sparkles } from 'lucide-react';

export default function Reviews() {
  const reviewsList = [
    {
      initials: 'DR',
      name: 'Deepa & Rahul M.',
      location: 'Bangalore, India • Verified Stay',
      rating: '10 / 10',
      quote:
        'Waking up to the sea breeze and hearing the waves all night was pure magic. The homemade Appam and fish stew prepared by the host family was without doubt the best food we ate in all of Kerala!'
    },
    {
      initials: 'MT',
      name: 'Michael T.',
      location: 'Munich, Germany • Verified Stay',
      rating: '9.8 / 10',
      quote:
        'A true coastal sanctuary in Kannur. The room was spotless, peaceful, and stepping out through the private beach gate directly onto Adikadalayi Beach at sunset was completely unforgettable.'
    },
    {
      initials: 'LS',
      name: 'Lakshmi S.',
      location: 'Kochi, India • Verified Stay',
      rating: '10 / 10',
      quote:
        'The hosts are exceptionally warm and attentive. They guided us on Theyyam ritual schedules, arranged a trustworthy airport taxi, and served fresh filter coffee on the verandah each morning. 10/10!'
    }
  ];

  return (
    <section id="reviews" className="py-16 sm:py-24 bg-sand-100 border-t border-sand-300/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Verified Banner */}
        <div className="bg-gradient-to-br from-teal-900 to-teal-950 text-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-xl mb-10 sm:mb-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Score Box */}
            <div className="lg:col-span-5 flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-6">
              <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 flex flex-col items-center justify-center text-center shadow-inner shrink-0">
                <span className="font-serif text-3xl sm:text-5xl font-extrabold text-amber-300 leading-none">9.6</span>
                <span className="text-[9px] sm:text-xs uppercase tracking-widest text-sand-200 font-semibold mt-1">out of 10</span>
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold mb-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Exceptional Rating
                </div>
                <h3 className="font-serif text-xl sm:text-2xl lg:text-3xl font-bold text-white">
                  Guest-Favorite Stay in Kannur
                </h3>
                <p className="text-xs sm:text-sm text-sand-300 mt-1 leading-relaxed">
                  Verified reviews from travelers on Agoda & Booking.com (Property ID: 63999257).
                </p>
              </div>
            </div>

            {/* Feature Trust Badges */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t lg:border-t-0 lg:border-l border-white/15 pt-6 lg:pt-0 lg:pl-8">
              <div className="space-y-1">
                <div className="text-amber-300 font-bold text-base sm:text-lg flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" /> 10.0 / 10
                </div>
                <p className="text-xs font-bold text-white">Direct Beach Location</p>
                <p className="text-[11px] text-sand-300">Zero distance to Adikadalayi sand</p>
              </div>

              <div className="space-y-1">
                <div className="text-amber-300 font-bold text-base sm:text-lg flex items-center gap-1.5">
                  <Heart className="w-4 h-4" /> 9.8 / 10
                </div>
                <p className="text-xs font-bold text-white">Host Warmth & Care</p>
                <p className="text-[11px] text-sand-300">Family-style personalized care</p>
              </div>

              <div className="space-y-1">
                <div className="text-amber-300 font-bold text-base sm:text-lg flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> 9.7 / 10
                </div>
                <p className="text-xs font-bold text-white">Sparkling Cleanliness</p>
                <p className="text-[11px] text-sand-300">Spotless rooms & fresh linens</p>
              </div>
            </div>
          </div>
        </div>

        {/* 3 Review Cards (Responsive 1 col mobile, 3 col tablet/desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviewsList.map((rev, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-sand-300 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400 text-sm">★★★★★</div>
                  <span className="text-[11px] font-bold text-teal bg-teal-50 px-2.5 py-0.5 rounded-full">
                    {rev.rating}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-charcoal leading-relaxed italic">
                  "{rev.quote}"
                </p>
              </div>
              <div className="pt-5 mt-4 border-t border-sand-200 flex items-center gap-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-teal text-white font-bold text-xs flex items-center justify-center shrink-0">
                  {rev.initials}
                </div>
                <div>
                  <h5 className="text-xs font-bold text-charcoal">{rev.name}</h5>
                  <p className="text-[10px] sm:text-[11px] text-charcoal-muted">{rev.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
