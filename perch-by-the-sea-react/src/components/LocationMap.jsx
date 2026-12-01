import React from 'react';
import { Plane, Train, Bus, MapPin, Phone, Mail } from 'lucide-react';

export default function LocationMap({ siteStore }) {
  const settings = siteStore.settings || {};

  return (
    <section id="location" className="py-16 sm:py-24 bg-sand-200/50 border-t border-sand-300/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Distances & Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-teal">Getting to the Beach</span>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-charcoal tracking-tight mt-1.5">
                Location & Travel Directions
              </h2>
              <p className="text-charcoal-muted text-xs sm:text-base mt-2 leading-relaxed">
                Perch by the Sea is situated in the peaceful coastal hamlet of Adikadalayi, Burnacherry, Kannur, comfortably accessible from airport and train stations.
              </p>
            </div>

            {/* Transit Distance Cards */}
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-white border border-sand-300 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal flex items-center justify-center shrink-0">
                    <Plane className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-charcoal">Kannur Int'l Airport (CNN)</h4>
                    <p className="text-[11px] text-charcoal-muted">Direct airport pickup cabs arranged (₹1,200)</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-teal bg-teal-50 px-2.5 py-1 rounded-lg shrink-0">
                  ~30 km (45m)
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-sand-300 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-laterite-50 text-laterite flex items-center justify-center shrink-0">
                    <Train className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-charcoal">Kannur Railway Station (CAN)</h4>
                    <p className="text-[11px] text-charcoal-muted">Quick taxi or auto-rickshaw from main town</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-laterite bg-laterite-50 px-2.5 py-1 rounded-lg shrink-0">
                  ~4 km (10m)
                </span>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-sand-300 shadow-sm flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                    <Bus className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-charcoal">Kannur New Bus Stand</h4>
                    <p className="text-[11px] text-charcoal-muted">KSRTC Interstate & Deluxe buses</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg shrink-0">
                  ~5 km (12m)
                </span>
              </div>
            </div>

            {/* Direct Host Contact Box */}
            <div className="p-5 rounded-2xl bg-white border border-sand-300 shadow-sm space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-charcoal-muted">Direct Host Contact</h4>
              <div className="space-y-2 text-xs text-charcoal">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-laterite shrink-0" />
                  <span>{settings.address || 'Adikadalayi Beach Road, Burnacherry, Kannur, Kerala 670007'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-teal shrink-0" />
                  <span>{settings.phone || '+91 94950 12345'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-teal shrink-0" />
                  <span>{settings.email || 'stay@perchbythesea.com'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Google Maps Embed */}
          <div className="lg:col-span-7 h-[340px] sm:h-[420px] rounded-3xl overflow-hidden shadow-xl border-4 border-white bg-sand-200">
            <iframe
              title="Perch by the Sea Adikadalayi Kannur Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3904.6067339798547!2d75.3615598!3d11.8596646!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba422c5e533cb99%3A0xc39f9702ba7eb904!2sAdikadalayi%20Beach!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full grayscale-[0.2] hover:grayscale-0 transition-all"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
