import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function FloatingWhatsApp({ whatsappNumber }) {
  const number = whatsappNumber || '919495012345';

  return (
    <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex items-center gap-2 group pointer-events-none">
      <div className="hidden sm:block bg-charcoal text-white text-xs py-1.5 px-3 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        Chat with Perch Host on WhatsApp
      </div>
      <a
        href={`https://wa.me/${number}?text=Hello%20Perch%20by%20the%20Sea!%20I%20would%20like%20to%20inquire%20about%20staying%20at%20your%20Kannur%20homestay.`}
        target="_blank"
        rel="noreferrer"
        className="pointer-events-auto w-13 h-13 sm:w-14 sm:h-14 p-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center shadow-2xl hover:scale-105 active:scale-95 transition-all relative"
        aria-label="Direct WhatsApp Concierge"
      >
        <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-25 pointer-events-none"></span>
        <MessageCircle className="w-7 h-7" />
      </a>
    </div>
  );
}
