import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Story from './components/Story';
import Rooms from './components/Rooms';
import AvailabilityCalendar from './components/AvailabilityCalendar';
import PhotoGallery from './components/PhotoGallery';
import Lightbox from './components/Lightbox';
import Breakfast from './components/Breakfast';
import Reviews from './components/Reviews';
import KannurGuide from './components/KannurGuide';
import LocationMap from './components/LocationMap';
import WhatsAppBookingModal from './components/WhatsAppBookingModal';
import AdminModal from './components/AdminModal';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Toast from './components/Toast';
import PrivacyPolicyPage from './components/PrivacyPolicyPage';

import { DEFAULT_CONFIG, DEFAULT_GALLERY } from './data/homestayData';

const STORE_KEY = 'perch_by_the_sea_store_v2';

function formatLocalDate(d) {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function App() {
  // 1. LocalStorage Store
  const [siteStore, setSiteStore] = useState(() => {
    try {
      const stored = localStorage.getItem(STORE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (!parsed.gallery || parsed.gallery.length === 0) {
          parsed.gallery = DEFAULT_GALLERY;
        }
        return parsed;
      }
    } catch (e) {
      console.warn('LocalStorage error:', e);
    }
    return DEFAULT_CONFIG;
  });

  // Save to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(siteStore));
    } catch (e) {
      console.warn('Failed to save to localStorage:', e);
    }
  }, [siteStore]);

  // 2. Search & Booking State
  const [searchState, setSearchState] = useState(() => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const twoDaysLater = new Date(today);
    twoDaysLater.setDate(today.getDate() + 3);

    return {
      checkin: formatLocalDate(tomorrow),
      checkout: formatLocalDate(twoDaysLater),
      guests: '2',
      nights: 2,
      isAdminLoggedIn: sessionStorage.getItem('perch_is_admin') === 'true'
    };
  });

  // 3. Modal & UI State
  const [activePage, setActivePage] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('page') === 'privacy-policy' ? 'privacy' : 'home';
  });
  const [bookingRoomKey, setBookingRoomKey] = useState(null); // room key for WhatsApp booking modal
  const [adminOpen, setAdminOpen] = useState(false);
  const [lightboxData, setLightboxData] = useState(null); // { photo, index, list }
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      const params = new URLSearchParams(window.location.search);
      setActivePage(params.get('page') === 'privacy-policy' ? 'privacy' : 'home');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const openPrivacyPolicy = () => {
    window.history.pushState({}, '', '?page=privacy-policy');
    setActivePage('privacy');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const backHome = (targetHash = '') => {
    window.history.pushState({}, '', `${window.location.pathname}${targetHash}`);
    setActivePage('home');
    if (targetHash && targetHash.length > 1) {
      requestAnimationFrame(() => {
        const el = document.querySelector(targetHash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setToastVisible(true);
    setTimeout(() => {
      setToastVisible(false);
    }, 3500);
  };

  // Date changes handler
  const handleSearchChange = (e) => {
    const { name, value } = e.target;
    setSearchState((prev) => {
      const updated = { ...prev, [name]: value };
      if (updated.checkin && updated.checkout) {
        const inD = new Date(updated.checkin);
        const outD = new Date(updated.checkout);
        if (outD <= inD) {
          const nextDay = new Date(inD);
          nextDay.setDate(inD.getDate() + 1);
          updated.checkout = formatLocalDate(nextDay);
        }
        const diff = new Date(updated.checkout) - new Date(updated.checkin);
        updated.nights = Math.max(1, Math.round(diff / (1000 * 60 * 60 * 24)));
      }
      return updated;
    });
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const roomsEl = document.getElementById('rooms');
    if (roomsEl) {
      roomsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectCalendarDate = (dateStr) => {
    const inDate = new Date(dateStr);
    const outDate = new Date(inDate);
    outDate.setDate(inDate.getDate() + searchState.nights);

    setSearchState((prev) => ({
      ...prev,
      checkin: dateStr,
      checkout: formatLocalDate(outDate)
    }));

    const roomsEl = document.getElementById('rooms');
    if (roomsEl) {
      roomsEl.scrollIntoView({ behavior: 'smooth' });
    }
    showToast(`Check-in set to ${dateStr}`);
  };

  // Lightbox handlers
  const handleOpenLightbox = (photo, index, list) => {
    setLightboxData({ photo, index, list });
  };

  const handleCloseLightbox = () => {
    setLightboxData(null);
  };

  const handlePrevLightbox = () => {
    if (!lightboxData) return;
    const { index, list } = lightboxData;
    const newIdx = index === 0 ? list.length - 1 : index - 1;
    setLightboxData({ photo: list[newIdx], index: newIdx, list });
  };

  const handleNextLightbox = () => {
    if (!lightboxData) return;
    const { index, list } = lightboxData;
    const newIdx = index === list.length - 1 ? 0 : index + 1;
    setLightboxData({ photo: list[newIdx], index: newIdx, list });
  };

  // Admin handlers
  const handleAdminLogin = () => {
    setSearchState((prev) => ({ ...prev, isAdminLoggedIn: true }));
    sessionStorage.setItem('perch_is_admin', 'true');
    showToast('Logged in as Host Admin');
  };

  const handleAdminLogout = () => {
    setSearchState((prev) => ({ ...prev, isAdminLoggedIn: false }));
    sessionStorage.removeItem('perch_is_admin');
    setAdminOpen(false);
    showToast('Logged out of Admin Portal');
  };

  const handleSaveMedia = (mediaUpdates) => {
    setSiteStore((prev) => ({
      ...prev,
      media: { ...prev.media, ...mediaUpdates }
    }));
    showToast('Primary photos updated successfully!');
  };

  const handleSaveTariffs = (tariffsUpdates) => {
    setSiteStore((prev) => ({
      ...prev,
      rooms: tariffsUpdates
    }));
    showToast('Room rates and details saved!');
  };

  const handleAddBlockedDate = (roomId, dateStr) => {
    setSiteStore((prev) => {
      const room = prev.rooms[roomId];
      if (!room) return prev;
      const current = room.bookedDates || [];
      if (current.includes(dateStr)) return prev;
      return {
        ...prev,
        rooms: {
          ...prev.rooms,
          [roomId]: {
            ...room,
            bookedDates: [...current, dateStr]
          }
        }
      };
    });
    showToast(`Blocked ${dateStr} for ${roomId}`);
  };

  const handleRemoveBlockedDate = (roomId, dateStr) => {
    setSiteStore((prev) => {
      const room = prev.rooms[roomId];
      if (!room) return prev;
      return {
        ...prev,
        rooms: {
          ...prev.rooms,
          [roomId]: {
            ...room,
            bookedDates: (room.bookedDates || []).filter((d) => d !== dateStr)
          }
        }
      };
    });
    showToast(`Unblocked ${dateStr}`);
  };

  const handleAddGalleryPhoto = (newPhoto) => {
    setSiteStore((prev) => ({
      ...prev,
      gallery: [newPhoto, ...(prev.gallery || [])]
    }));
    showToast('Photo added to public gallery!');
  };

  const handleDeleteGalleryPhoto = (index) => {
    setSiteStore((prev) => {
      const updated = [...(prev.gallery || [])];
      updated.splice(index, 1);
      return { ...prev, gallery: updated };
    });
    showToast('Photo removed from gallery');
  };

  const handleResetGallery = () => {
    setSiteStore((prev) => ({
      ...prev,
      gallery: DEFAULT_GALLERY
    }));
    showToast('Gallery restored to verified property photos!');
  };

  const handleClearReservations = () => {
    setSiteStore((prev) => ({
      ...prev,
      reservations: []
    }));
    showToast('Inquiry log cleared');
  };

  const handleSaveSettings = (newSettings) => {
    setSiteStore((prev) => {
      const updated = {
        ...prev,
        settings: {
          ...prev.settings,
          whatsapp: newSettings.whatsapp,
          phone: newSettings.phone,
          email: newSettings.email,
          address: newSettings.address
        }
      };
      if (newSettings.password) {
        updated.credentials = {
          ...prev.credentials,
          password: newSettings.password
        };
      }
      return updated;
    });
    showToast('Host settings saved successfully!');
  };

  const handleFactoryReset = () => {
    localStorage.removeItem(STORE_KEY);
    setSiteStore(DEFAULT_CONFIG);
    showToast('Reset to default configuration complete!');
  };

  const handleConfirmReservation = (inquiry) => {
    setSiteStore((prev) => ({
      ...prev,
      reservations: [inquiry, ...(prev.reservations || [])]
    }));
    showToast('Booking request logged!');
  };

  const handleAnchorClickCapture = (e) => {
    if (activePage !== 'privacy') return;
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    e.preventDefault();
    backHome(href === '#' ? '' : href);
  };

  return (
    <div
      onClickCapture={handleAnchorClickCapture}
      className="min-h-screen bg-sand-100 flex flex-col justify-between selection:bg-teal selection:text-white"
    >
      {/* Navbar */}
      <Navbar
        siteStore={siteStore}
        searchState={searchState}
        onOpenAdmin={() => setAdminOpen(true)}
        onLogoutAdmin={handleAdminLogout}
      />

      {/* Main Page Sections */}
      <main className="flex-1">
        {activePage === 'privacy' ? (
          <PrivacyPolicyPage siteStore={siteStore} onBackHome={() => backHome()} />
        ) : (
          <>
            <Hero
              siteStore={siteStore}
              searchState={searchState}
              onSearchChange={handleSearchChange}
              onSearchSubmit={handleSearchSubmit}
            />

            <Story siteStore={siteStore} />

            <Rooms
              siteStore={siteStore}
              searchState={searchState}
              onBookRoomClick={(roomKey) => setBookingRoomKey(roomKey)}
            />

            <AvailabilityCalendar
              siteStore={siteStore}
              searchState={searchState}
              onSelectDate={handleSelectCalendarDate}
            />

            <PhotoGallery
              siteStore={siteStore}
              onOpenLightbox={handleOpenLightbox}
            />

            <Reviews />

            <Breakfast />

            <KannurGuide />

            <LocationMap siteStore={siteStore} />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer
        siteStore={siteStore}
        onOpenAdmin={() => setAdminOpen(true)}
        onOpenPrivacyPolicy={openPrivacyPolicy}
      />

      {/* Floating WhatsApp CTA */}
      <FloatingWhatsApp whatsappNumber={siteStore.settings?.whatsapp} />

      {/* WhatsApp Direct Booking Modal */}
      {bookingRoomKey && (
        <WhatsAppBookingModal
          room={siteStore.rooms[bookingRoomKey]}
          searchState={searchState}
          siteStore={siteStore}
          onClose={() => setBookingRoomKey(null)}
          onConfirmReservation={handleConfirmReservation}
        />
      )}

      {/* Fullscreen Lightbox */}
      {lightboxData && (
        <Lightbox
          photo={lightboxData.photo}
          currentIndex={lightboxData.index}
          totalCount={lightboxData.list.length}
          onClose={handleCloseLightbox}
          onPrev={handlePrevLightbox}
          onNext={handleNextLightbox}
        />
      )}

      {/* Host Admin Dashboard & Media Modal */}
      <AdminModal
        isOpen={adminOpen}
        isLoggedIn={searchState.isAdminLoggedIn}
        siteStore={siteStore}
        onClose={() => setAdminOpen(false)}
        onLogin={handleAdminLogin}
        onLogout={handleAdminLogout}
        onSaveMedia={handleSaveMedia}
        onSaveTariffs={handleSaveTariffs}
        onAddBlockedDate={handleAddBlockedDate}
        onRemoveBlockedDate={handleRemoveBlockedDate}
        onAddGalleryPhoto={handleAddGalleryPhoto}
        onDeleteGalleryPhoto={handleDeleteGalleryPhoto}
        onResetGallery={handleResetGallery}
        onClearReservations={handleClearReservations}
        onSaveSettings={handleSaveSettings}
        onFactoryReset={handleFactoryReset}
      />

      {/* Toast Alert */}
      <Toast message={toastMessage} visible={toastVisible} />
    </div>
  );
}
