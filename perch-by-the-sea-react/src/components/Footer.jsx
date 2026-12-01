import React from 'react';
import { Waves, MessageCircle, Mail, Key } from 'lucide-react';

export default function Footer({ siteStore, onOpenAdmin, onOpenPrivacyPolicy }) {
  const hostWa = siteStore.settings?.whatsapp || '919495012345';
  const settings = siteStore.settings || {};

  return (
    <footer className="bg-teal-950 text-sand-200 border-t border-teal-900 pt-16 pb-24 sm:pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-teal-900/80">
          {/* Brand Summary */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-teal text-white flex items-center justify-center shadow-md">
                <Waves className="w-5 h-5" />
              </div>
              <span className="font-serif text-2xl font-bold text-sand-50">Perch by the Sea</span>
            </div>
            <p className="text-xs sm:text-sm text-sand-300 leading-relaxed max-w-sm">
              An intimate beachfront homestay & Malabar bed-and-breakfast in Adikadalayi, Kannur, Kerala. Direct beach access, calming Arabian Sea tides, and authentic Kerala home-cooked hospitality.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-amber-300 text-xs font-semibold">
              <span>★ 9.6 / 10 Exceptional</span>
              <span className="text-sand-300">• Agoda ID: 63999257</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-serif text-base font-bold text-sand-50">The Homestay</h4>
            <ul className="space-y-2 text-xs text-sand-300">
              <li><a href="#story" className="hover:text-laterite transition-colors">About Our Stay</a></li>
              <li><a href="#rooms" className="hover:text-laterite transition-colors">Rooms & Tariffs</a></li>
              <li><a href="#gallery" className="hover:text-laterite transition-colors">Real Photo Gallery</a></li>
              <li><a href="#reviews" className="hover:text-laterite transition-colors">Guest Reviews (9.6)</a></li>
              <li><a href="#breakfast" className="hover:text-laterite transition-colors">Malabar Breakfast</a></li>
            </ul>
          </div>

          {/* Explore Kannur */}
          <div className="space-y-3">
            <h4 className="font-serif text-base font-bold text-sand-50">Explore Kannur</h4>
            <ul className="space-y-2 text-xs text-sand-300">
              <li><a href="#kannur" className="hover:text-laterite transition-colors">Theyyam Rituals Guide</a></li>
              <li><a href="#kannur" className="hover:text-laterite transition-colors">Muzhappilangad Beach</a></li>
              <li><a href="#kannur" className="hover:text-laterite transition-colors">St. Angelo Fort</a></li>
              <li><a href="#location" className="hover:text-laterite transition-colors">Airport Taxi Service</a></li>
              <li><a href="#location" className="hover:text-laterite transition-colors">Directions & Map</a></li>
            </ul>
          </div>

          {/* Direct Host Contact */}
          <div className="space-y-3">
            <h4 className="font-serif text-base font-bold text-sand-50">Contact Host</h4>
            <p className="text-xs text-sand-300 leading-relaxed">
              {settings.address || 'Adikadalayi Beach Road, Burnacherry, Kannur, Kerala 670007, India'}
            </p>
            <div className="pt-1 space-y-2">
              <a
                href={`https://wa.me/${hostWa}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs text-emerald-400 hover:text-emerald-300 font-semibold"
              >
                <MessageCircle className="w-4 h-4" /> {settings.phone || '+91 94950 12345'} (WhatsApp)
              </a>
              <p className="text-xs text-sand-400 flex items-center gap-2">
                <Mail className="w-4 h-4 text-sand-400" /> {settings.email || 'stay@perchbythesea.com'}
              </p>
            </div>
          </div>
        </div>

        {/* Copyright & Discreet Admin Link */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sand-400 sm:pr-20">
          <p>© 2026 Perch by the Sea. All rights reserved. Adikadalayi, Kannur, Kerala.</p>
          <div className="flex items-center gap-6">
            <a
              href="?page=privacy-policy"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                  e.preventDefault();
                  onOpenPrivacyPolicy();
                }
              }}
              className="hover:text-sand-200 transition-colors"
            >
              Privacy Policy
            </a>
            <a href="#" className="hover:text-sand-200 transition-colors">House Rules</a>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="relative z-10 cursor-pointer text-sand-300 hover:text-laterite transition-colors flex items-center gap-1.5 font-medium"
            >
              <Key className="w-3.5 h-3.5" /> Admin Login
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
