import React, { useState } from 'react';
import { Waves, MessageCircle, Menu, X, SlidersHorizontal, LogOut } from 'lucide-react';

export default function Navbar({ siteStore, searchState, onOpenAdmin, onLogoutAdmin }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const hostWa = siteStore.settings.whatsapp || '919495012345';

  return (
    <>
      {/* Host Admin Status Bar */}
      {searchState.isAdminLoggedIn && (
        <div className="bg-charcoal text-sand-100 text-xs py-2.5 px-4 border-b border-white/10 z-50 sticky top-0 transition-all shadow-md">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="font-medium tracking-wide">Host Admin Portal Active</span>
              <span className="hidden sm:inline text-sand-300">| Perch by the Sea (ID: 63999257)</span>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onOpenAdmin}
                className="px-3.5 py-1.5 rounded-lg bg-teal hover:bg-teal-700 text-white font-semibold transition-colors flex items-center gap-1.5 shadow-sm text-xs"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" /> Dashboard & Media
              </button>
              <button
                type="button"
                onClick={onLogoutAdmin}
                className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-sand-200 hover:text-white transition-colors flex items-center gap-1 text-xs"
              >
                <LogOut className="w-3.5 h-3.5" /> Log Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Sticky Navbar */}
      <header className="sticky top-0 z-40 glass-nav border-b border-sand-300/70 transition-all duration-300 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Brand Logo */}
            <a href="#" className="flex items-center gap-3 group focus:outline-none">
              <div className="w-11 h-11 rounded-2xl bg-teal text-white flex items-center justify-center shadow-md group-hover:bg-laterite transition-colors">
                <Waves className="w-6 h-6" />
              </div>
              <div>
                <span className="block font-serif text-xl sm:text-2xl font-bold tracking-tight text-teal group-hover:text-laterite transition-colors">
                  Perch by the Sea
                </span>
                <span className="block text-[11px] uppercase tracking-widest text-charcoal-muted font-medium">
                  Adikadalayi Beach, Kannur
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-charcoal">
              <a href="#story" className="hover:text-laterite transition-colors py-1">The Stay</a>
              <a href="#rooms" className="hover:text-laterite transition-colors py-1">Rooms & Rates</a>
              <a href="#gallery" className="hover:text-laterite transition-colors py-1">Photo Gallery</a>
              <a href="#reviews" className="hover:text-laterite transition-colors py-1">Reviews</a>
              <a href="#breakfast" className="hover:text-laterite transition-colors py-1">Malabar B&B</a>
              <a href="#kannur" className="hover:text-laterite transition-colors py-1">Kannur Guide</a>
              <a href="#location" className="hover:text-laterite transition-colors py-1">Location</a>
            </nav>

            {/* Action Buttons */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* WhatsApp Button */}
              <a
                href={`https://wa.me/${hostWa}`}
                target="_blank"
                rel="noreferrer"
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-all shadow-sm hover:shadow whitespace-nowrap"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>

              {/* Mobile Hamburger Toggle */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2.5 rounded-xl text-charcoal hover:bg-sand-200 transition-colors focus:outline-none"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-b border-sand-300 bg-sand-100 px-6 pt-3 pb-6 space-y-3.5 shadow-xl animate-in slide-in-from-top-2">
            <div className="grid grid-cols-2 gap-2 text-sm font-medium text-charcoal pt-2">
              <a
                href="#story"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3 rounded-lg hover:bg-sand-200 transition-colors"
              >
                The Stay
              </a>
              <a
                href="#rooms"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3 rounded-lg hover:bg-sand-200 transition-colors"
              >
                Rooms & Rates
              </a>
              <a
                href="#gallery"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3 rounded-lg hover:bg-sand-200 transition-colors"
              >
                Photo Gallery
              </a>
              <a
                href="#reviews"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3 rounded-lg hover:bg-sand-200 transition-colors"
              >
                Guest Reviews
              </a>
              <a
                href="#breakfast"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3 rounded-lg hover:bg-sand-200 transition-colors"
              >
                Malabar B&B
              </a>
              <a
                href="#kannur"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3 rounded-lg hover:bg-sand-200 transition-colors"
              >
                Kannur Guide
              </a>
              <a
                href="#location"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 px-3 rounded-lg hover:bg-sand-200 transition-colors col-span-2"
              >
                Location
              </a>
            </div>
            <div className="pt-3 border-t border-sand-200">
              <a
                href={`https://wa.me/${hostWa}`}
                target="_blank"
                rel="noreferrer"
                className="w-full text-center py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold flex items-center justify-center gap-2 text-sm shadow-md"
              >
                <MessageCircle className="w-4 h-4" /> Chat Directly on WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
