import React, { useState } from 'react';
import { X, Shield, LogIn, SlidersHorizontal, Image, Tag, CalendarX, Inbox, Settings, Plus, RotateCcw, Trash2, Save } from 'lucide-react';
import { DEFAULT_GALLERY } from '../data/homestayData';

export default function AdminModal({
  isOpen,
  isLoggedIn,
  siteStore,
  onClose,
  onLogin,
  onLogout,
  onSaveMedia,
  onSaveTariffs,
  onAddBlockedDate,
  onRemoveBlockedDate,
  onAddGalleryPhoto,
  onDeleteGalleryPhoto,
  onResetGallery,
  onClearReservations,
  onSaveSettings,
  onFactoryReset
}) {
  const [activeTab, setActiveTab] = useState('media');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState(false);

  // Gallery add photo state
  const [newPhotoPreview, setNewPhotoPreview] = useState('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&q=80');
  const [newPhotoUrl, setNewPhotoUrl] = useState('');
  const [newPhotoCat, setNewPhotoCat] = useState('property');
  const [newPhotoTitle, setNewPhotoTitle] = useState('');

  // Primary photos state
  const [heroImg, setHeroImg] = useState(siteStore.media.hero);
  const [storyImg, setStoryImg] = useState(siteStore.media.story);
  const [roomOcean, setRoomOcean] = useState(siteStore.media.room_oceanfront);
  const [roomSea, setRoomSea] = useState(siteStore.media.room_seabreeze);

  // Tariffs state
  const [tariffs, setTariffs] = useState({
    oceanfront: { ...siteStore.rooms.oceanfront },
    seabreeze: { ...siteStore.rooms.seabreeze },
    garden: { ...siteStore.rooms.garden }
  });

  // Date block state
  const [blockRoom, setBlockRoom] = useState('oceanfront');
  const [blockDate, setBlockDate] = useState('');

  // Settings state
  const [settingWa, setSettingWa] = useState(siteStore.settings.whatsapp || '919495012345');
  const [settingPhone, setSettingPhone] = useState(siteStore.settings.phone || '+91 94950 12345');
  const [settingEmail, setSettingEmail] = useState(siteStore.settings.email || 'stay@perchbythesea.com');
  const [settingAddress, setSettingAddress] = useState(siteStore.settings.address || 'Adikadalayi Beach Road, Burnacherry, Kannur, Kerala 670007');
  const [newPassword, setNewPassword] = useState('');

  if (!isOpen) return null;

  // Handle Login submission
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const expectedUser = siteStore.credentials?.username || 'admin';
    const expectedPass = siteStore.credentials?.password || 'perch2026';
    if (username.trim() === expectedUser && password === expectedPass) {
      setLoginError(false);
      onLogin();
    } else {
      setLoginError(true);
    }
  };

  const handleFileUpload = (e, setter) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setter(ev.target.result);
      reader.readAsDataURL(file);
    }
  };

  const handleAddPhoto = () => {
    if (!newPhotoPreview) {
      alert('Please upload an image file or provide an image URL.');
      return;
    }
    const newPhoto = {
      id: `photo-custom-${Date.now()}`,
      src: newPhotoPreview,
      alt: newPhotoTitle || 'Perch by the Sea Kannur',
      category: newPhotoCat,
      title: newPhotoTitle || 'Perch by the Sea Kannur'
    };
    onAddGalleryPhoto(newPhoto);
    setNewPhotoTitle('');
    setNewPhotoUrl('');
  };

  const handleSaveTariffsClick = () => {
    onSaveTariffs(tariffs);
  };

  const handleSaveSettingsClick = () => {
    onSaveSettings({
      whatsapp: settingWa.replace(/[^0-9]/g, ''),
      phone: settingPhone,
      email: settingEmail,
      address: settingAddress,
      password: newPassword.trim() || undefined
    });
  };

  // If NOT logged in, show Login Form
  if (!isLoggedIn) {
    return (
      <div className="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl max-w-sm w-full p-6 sm:p-8 shadow-2xl border border-sand-300 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-teal text-white flex items-center justify-center">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-xl font-bold text-charcoal">Host Admin Portal</h3>
            </div>
            <button type="button" onClick={onClose} className="text-charcoal-muted hover:text-charcoal p-1">
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="text-xs text-charcoal-muted">
            Sign in to manage real homestay images, room tariffs, blocked dates, and guest inquiries.
          </p>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 text-xs bg-sand-50 focus:ring-2 focus:ring-teal outline-none font-medium min-h-[40px]"
                placeholder="admin"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 text-xs bg-sand-50 focus:ring-2 focus:ring-teal outline-none font-medium min-h-[40px]"
                placeholder="••••••••"
                required
              />
            </div>

            {loginError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                Invalid credentials. (Default: admin / perch2026)
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-teal hover:bg-teal-700 text-white font-bold text-xs shadow-md transition-colors flex items-center justify-center gap-1.5 min-h-[44px]"
            >
              <LogIn className="w-4 h-4" /> Sign In to Portal
            </button>
          </form>

          <div className="p-3 rounded-xl bg-sand-100 text-[11px] text-charcoal-muted text-center border border-sand-200">
            Demo Credentials: <strong className="text-teal">admin</strong> / <strong className="text-teal">perch2026</strong>
          </div>
        </div>
      </div>
    );
  }

  // If Logged In, show Full Dashboard Modal
  return (
    <div className="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-3 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-sand-300 my-auto overflow-hidden">
        {/* Top Header */}
        <div className="bg-charcoal text-white p-4 sm:p-6 flex items-center justify-between border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-teal text-white flex items-center justify-center shadow-md shrink-0">
              <SlidersHorizontal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg sm:text-2xl font-bold">Perch by the Sea — Host Portal</h3>
              <p className="text-xs text-sand-300">Live Customization & Real Photos (Property ID: 63999257)</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onLogout}
              className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-sand-200 transition-colors"
            >
              Log Out
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-sand-300 bg-sand-100 px-4 sm:px-6 overflow-x-auto no-scrollbar shrink-0 gap-2 sm:gap-4 text-xs font-bold">
          <button
            type="button"
            onClick={() => setActiveTab('media')}
            className={`py-3.5 px-3 border-b-2 whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'media' ? 'border-teal text-teal' : 'border-transparent text-charcoal-muted hover:text-charcoal'
            }`}
          >
            <Image className="w-4 h-4" /> Photos & Media Manager
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('tariffs')}
            className={`py-3.5 px-3 border-b-2 whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'tariffs' ? 'border-teal text-teal' : 'border-transparent text-charcoal-muted hover:text-charcoal'
            }`}
          >
            <Tag className="w-4 h-4" /> Room Rates & Details
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('calendar')}
            className={`py-3.5 px-3 border-b-2 whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'calendar' ? 'border-teal text-teal' : 'border-transparent text-charcoal-muted hover:text-charcoal'
            }`}
          >
            <CalendarX className="w-4 h-4" /> Date Blocker
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('reservations')}
            className={`py-3.5 px-3 border-b-2 whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'reservations' ? 'border-teal text-teal' : 'border-transparent text-charcoal-muted hover:text-charcoal'
            }`}
          >
            <Inbox className="w-4 h-4" /> Inquiries ({siteStore.reservations?.length || 0})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('settings')}
            className={`py-3.5 px-3 border-b-2 whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'settings' ? 'border-teal text-teal' : 'border-transparent text-charcoal-muted hover:text-charcoal'
            }`}
          >
            <Settings className="w-4 h-4" /> Host Settings
          </button>
        </div>

        {/* Scrollable Contents */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6 text-charcoal">
          {/* TAB 1: MEDIA */}
          {activeTab === 'media' && (
            <div className="space-y-8">
              {/* Primary Website Images */}
              <div className="space-y-4">
                <div>
                  <h4 className="font-serif text-base sm:text-lg font-bold text-teal">Primary Banners & Room Covers</h4>
                  <p className="text-xs text-charcoal-muted">Update key hero photography, homestay story image, and individual room covers.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Hero */}
                  <div className="p-4 rounded-2xl bg-sand-50 border border-sand-300 space-y-3">
                    <label className="block text-xs font-bold text-charcoal">Hero Section Background Photo</label>
                    <div className="h-32 rounded-xl overflow-hidden bg-sand-200">
                      <img src={heroImg} className="w-full h-full object-cover" alt="Hero Preview" />
                    </div>
                    <div className="space-y-2">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileUpload(e, setHeroImg)}
                        className="text-[11px] block w-full text-charcoal file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:text-[11px] file:font-semibold file:bg-teal-50 file:text-teal hover:file:bg-teal-100 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={heroImg.startsWith('data:') ? '' : heroImg}
                        onChange={(e) => setHeroImg(e.target.value)}
                        placeholder="Or paste image URL"
                        className="w-full px-2.5 py-1.5 rounded-lg border border-sand-300 text-xs bg-white"
                      />
                    </div>
                  </div>

                  {/* Story */}
                  <div className="p-4 rounded-2xl bg-sand-50 border border-sand-300 space-y-3">
                    <label className="block text-xs font-bold text-charcoal">Homestay Story Verandah Photo</label>
                    <div className="h-32 rounded-xl overflow-hidden bg-sand-200">
                      <img src={storyImg} className="w-full h-full object-cover" alt="Story Preview" />
                    </div>
                    <div className="space-y-2">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileUpload(e, setStoryImg)}
                        className="text-[11px] block w-full text-charcoal file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:text-[11px] file:font-semibold file:bg-teal-50 file:text-teal hover:file:bg-teal-100 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={storyImg.startsWith('data:') ? '' : storyImg}
                        onChange={(e) => setStoryImg(e.target.value)}
                        placeholder="Or paste image URL"
                        className="w-full px-2.5 py-1.5 rounded-lg border border-sand-300 text-xs bg-white"
                      />
                    </div>
                  </div>

                  {/* Room 1 */}
                  <div className="p-4 rounded-2xl bg-sand-50 border border-sand-300 space-y-3">
                    <label className="block text-xs font-bold text-charcoal">Oceanfront Room Cover Photo</label>
                    <div className="h-32 rounded-xl overflow-hidden bg-sand-200">
                      <img src={roomOcean} className="w-full h-full object-cover" alt="Oceanfront Preview" />
                    </div>
                    <div className="space-y-2">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileUpload(e, setRoomOcean)}
                        className="text-[11px] block w-full text-charcoal file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:text-[11px] file:font-semibold file:bg-teal-50 file:text-teal hover:file:bg-teal-100 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={roomOcean.startsWith('data:') ? '' : roomOcean}
                        onChange={(e) => setRoomOcean(e.target.value)}
                        placeholder="Or paste image URL"
                        className="w-full px-2.5 py-1.5 rounded-lg border border-sand-300 text-xs bg-white"
                      />
                    </div>
                  </div>

                  {/* Room 2 */}
                  <div className="p-4 rounded-2xl bg-sand-50 border border-sand-300 space-y-3">
                    <label className="block text-xs font-bold text-charcoal">Sea Breeze Suite Cover Photo</label>
                    <div className="h-32 rounded-xl overflow-hidden bg-sand-200">
                      <img src={roomSea} className="w-full h-full object-cover" alt="Sea Breeze Preview" />
                    </div>
                    <div className="space-y-2">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileUpload(e, setRoomSea)}
                        className="text-[11px] block w-full text-charcoal file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:text-[11px] file:font-semibold file:bg-teal-50 file:text-teal hover:file:bg-teal-100 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={roomSea.startsWith('data:') ? '' : roomSea}
                        onChange={(e) => setRoomSea(e.target.value)}
                        placeholder="Or paste image URL"
                        className="w-full px-2.5 py-1.5 rounded-lg border border-sand-300 text-xs bg-white"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onSaveMedia({
                        hero: heroImg,
                        story: storyImg,
                        room_oceanfront: roomOcean,
                        room_seabreeze: roomSea
                      })
                    }
                    className="px-6 py-2.5 rounded-xl bg-teal hover:bg-teal-700 text-white font-bold text-xs shadow-md transition-colors flex items-center gap-2 min-h-[40px]"
                  >
                    <Save className="w-4 h-4" /> Save Primary Photos
                  </button>
                </div>
              </div>

              {/* Real Homestay Gallery & Images Manager */}
              <div className="pt-6 border-t border-sand-300 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h4 className="font-serif text-base sm:text-lg font-bold text-teal">Real Homestay Gallery Manager</h4>
                    <p className="text-xs text-charcoal-muted">Add new real photos or manage the 59 verified property photos.</p>
                  </div>
                  <button
                    type="button"
                    onClick={onResetGallery}
                    className="text-xs text-laterite hover:text-laterite-700 underline font-semibold flex items-center gap-1 self-start sm:self-auto"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset to Default Real Photos
                  </button>
                </div>

                {/* Add Photo Card */}
                <div className="p-4 sm:p-5 rounded-2xl bg-teal-50/60 border border-teal-200/80 space-y-4">
                  <h5 className="text-xs font-bold uppercase tracking-wider text-teal flex items-center gap-1.5">
                    <Plus className="w-4 h-4" /> Add New Real Photo to Gallery
                  </h5>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                    {/* Live Preview */}
                    <div className="sm:col-span-3">
                      <div className="h-28 rounded-xl overflow-hidden bg-sand-200 border border-sand-300 flex items-center justify-center">
                        <img src={newPhotoPreview} className="w-full h-full object-cover" alt="Preview" />
                      </div>
                    </div>

                    <div className="sm:col-span-9 space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-semibold text-charcoal mb-1">Upload File (from device)</label>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleFileUpload(e, setNewPhotoPreview)}
                            className="text-[11px] block w-full text-charcoal file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-[11px] file:font-semibold file:bg-teal file:text-white hover:file:bg-teal-700 cursor-pointer"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-charcoal mb-1">Or Paste Image URL</label>
                          <input
                            type="text"
                            value={newPhotoUrl}
                            onChange={(e) => {
                              setNewPhotoUrl(e.target.value);
                              if (e.target.value) setNewPhotoPreview(e.target.value);
                            }}
                            placeholder="https://..."
                            className="w-full px-3 py-1.5 rounded-lg border border-sand-300 text-xs bg-white"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-semibold text-charcoal mb-1">Category</label>
                          <select
                            value={newPhotoCat}
                            onChange={(e) => setNewPhotoCat(e.target.value)}
                            className="w-full px-3 py-1.5 rounded-lg border border-sand-300 text-xs bg-white font-medium"
                          >
                            <option value="property">Property & Sea Views</option>
                            <option value="room">Rooms & Suites</option>
                            <option value="dining">Dining & Malabar Food</option>
                            <option value="facility">Homestay & Garden</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold text-charcoal mb-1">Photo Caption / Title</label>
                          <input
                            type="text"
                            value={newPhotoTitle}
                            onChange={(e) => setNewPhotoTitle(e.target.value)}
                            placeholder="e.g. Adikadalayi Sunset from Verandah"
                            className="w-full px-3 py-1.5 rounded-lg border border-sand-300 text-xs bg-white"
                          />
                        </div>
                      </div>

                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={handleAddPhoto}
                          className="py-2 px-5 rounded-xl bg-teal hover:bg-teal-700 text-white font-bold text-xs shadow-md transition-colors flex items-center gap-1.5 min-h-[38px]"
                        >
                          <Plus className="w-3.5 h-3.5" /> Add Photo to Public Gallery
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Current Gallery List */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-charcoal uppercase tracking-wider">
                      Current Gallery Photos ({siteStore.gallery?.length || 0})
                    </span>
                    <span className="text-[11px] text-charcoal-muted">Click Delete on any photo to remove</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-96 overflow-y-auto p-2 bg-sand-50 rounded-2xl border border-sand-200">
                    {siteStore.gallery?.map((item, idx) => (
                      <div
                        key={idx}
                        className="bg-white rounded-xl overflow-hidden border border-sand-300 shadow-sm p-1.5 flex flex-col justify-between"
                      >
                        <div className="h-24 rounded-lg overflow-hidden bg-sand-200 relative">
                          <img
                            src={item.src}
                            alt={item.title}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.src = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300&q=80';
                            }}
                          />
                          <span className="absolute top-1 left-1 bg-teal/90 text-white text-[9px] font-bold px-1.5 py-0.5 rounded uppercase">
                            {item.category}
                          </span>
                        </div>
                        <div className="pt-1.5 px-0.5 flex items-center justify-between gap-1">
                          <p className="text-[11px] font-medium text-charcoal truncate flex-1" title={item.title}>
                            {item.title}
                          </p>
                          <button
                            type="button"
                            onClick={() => onDeleteGalleryPhoto(idx)}
                            className="text-rose-600 hover:text-rose-800 p-1 rounded hover:bg-rose-50 text-[10px]"
                            title="Delete Photo"
                          >
                            <Trash2 className="w-3.5 h-3.5 inline" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: TARIFFS */}
          {activeTab === 'tariffs' && (
            <div className="space-y-6">
              <div>
                <h4 className="font-serif text-base sm:text-lg font-bold text-teal">Room Nightly Tariffs & Details</h4>
                <p className="text-xs text-charcoal-muted">Adjust base rates in INR (₹), guest capacities, and room features.</p>
              </div>

              {['oceanfront', 'seabreeze', 'garden'].map((key) => (
                <div key={key} className="p-4 rounded-2xl bg-sand-50 border border-sand-300 space-y-3">
                  <h5 className="text-xs font-bold text-teal uppercase tracking-wider">{tariffs[key].name}</h5>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[11px] text-charcoal-muted mb-1">Nightly Rate (₹)</label>
                      <input
                        type="number"
                        value={tariffs[key].rate}
                        onChange={(e) =>
                          setTariffs({
                            ...tariffs,
                            [key]: { ...tariffs[key], rate: parseInt(e.target.value, 10) || 0 }
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-sand-300 text-sm bg-white font-bold text-charcoal"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-charcoal-muted mb-1">Max Capacity</label>
                      <input
                        type="number"
                        value={tariffs[key].capacity}
                        onChange={(e) =>
                          setTariffs({
                            ...tariffs,
                            [key]: { ...tariffs[key], capacity: parseInt(e.target.value, 10) || 2 }
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-sand-300 text-sm bg-white font-medium text-charcoal"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] text-charcoal-muted mb-1">Badge Text</label>
                      <input
                        type="text"
                        value={tariffs[key].badge}
                        onChange={(e) =>
                          setTariffs({
                            ...tariffs,
                            [key]: { ...tariffs[key], badge: e.target.value }
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl border border-sand-300 text-xs bg-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] text-charcoal-muted mb-1">Description</label>
                    <textarea
                      rows="2"
                      value={tariffs[key].desc}
                      onChange={(e) =>
                        setTariffs({
                          ...tariffs,
                          [key]: { ...tariffs[key], desc: e.target.value }
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl border border-sand-300 text-xs bg-white"
                    ></textarea>
                  </div>
                </div>
              ))}

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleSaveTariffsClick}
                  className="px-6 py-2.5 rounded-xl bg-teal hover:bg-teal-700 text-white font-bold text-xs shadow-md transition-colors flex items-center gap-2 min-h-[40px]"
                >
                  <Save className="w-4 h-4" /> Save Room Rates
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: CALENDAR */}
          {activeTab === 'calendar' && (
            <div className="space-y-6">
              <div>
                <h4 className="font-serif text-base sm:text-lg font-bold text-teal">Block & Unblock Calendar Dates</h4>
                <p className="text-xs text-charcoal-muted">Mark specific dates as booked for maintenance or offline reservations.</p>
              </div>

              {/* Block Form */}
              <div className="p-4 sm:p-5 rounded-2xl bg-sand-50 border border-sand-300 space-y-3 max-w-lg">
                <h5 className="text-xs font-bold text-charcoal uppercase tracking-wider">Block a Date</h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] text-charcoal-muted mb-1">Select Room</label>
                    <select
                      value={blockRoom}
                      onChange={(e) => setBlockRoom(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-sand-300 text-xs bg-white"
                    >
                      <option value="oceanfront">Oceanfront Verandah Room</option>
                      <option value="seabreeze">Sea Breeze Balcony Suite</option>
                      <option value="garden">Beachside Garden Palm Room</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] text-charcoal-muted mb-1">Date to Block</label>
                    <input
                      type="date"
                      value={blockDate}
                      onChange={(e) => setBlockDate(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-sand-300 text-xs bg-white"
                    />
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    if (blockDate) {
                      onAddBlockedDate(blockRoom, blockDate);
                      setBlockDate('');
                    } else {
                      alert('Please pick a date to block.');
                    }
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-laterite hover:bg-laterite-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-sm transition-colors min-h-[40px]"
                >
                  <CalendarX className="w-3.5 h-3.5" /> Block Date for Room
                </button>
              </div>

              {/* Active Blocked Chips */}
              <div className="space-y-4">
                <h5 className="text-xs font-bold text-charcoal uppercase tracking-wider">Currently Blocked Dates</h5>
                {['oceanfront', 'seabreeze', 'garden'].map((key) => {
                  const roomObj = siteStore.rooms[key];
                  const dates = roomObj?.bookedDates || [];

                  return (
                    <div key={key}>
                      <span className="text-xs font-bold text-teal block mb-1.5">{roomObj.name}:</span>
                      <div className="flex flex-wrap gap-2">
                        {dates.length === 0 ? (
                          <span className="text-[11px] text-charcoal-muted italic">No dates blocked.</span>
                        ) : (
                          dates.map((d) => (
                            <span
                              key={d}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs bg-sand-200 text-charcoal font-medium border border-sand-300"
                            >
                              <span>{d}</span>
                              <button
                                type="button"
                                onClick={() => onRemoveBlockedDate(key, d)}
                                className="text-charcoal-muted hover:text-rose-600 font-bold ml-1 text-sm focus:outline-none"
                                title="Unblock date"
                              >
                                ×
                              </button>
                            </span>
                          ))
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: RESERVATIONS */}
          {activeTab === 'reservations' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-base sm:text-lg font-bold text-teal">Guest WhatsApp Booking Inquiries</h4>
                  <p className="text-xs text-charcoal-muted">All booking requests initiated through the website.</p>
                </div>
                <button
                  type="button"
                  onClick={onClearReservations}
                  className="text-xs text-rose-600 hover:text-rose-800 font-semibold flex items-center gap-1"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Clear Log
                </button>
              </div>

              <div className="border border-sand-300 rounded-2xl overflow-hidden shadow-sm overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-sand-100 border-b border-sand-300 text-charcoal font-bold">
                    <tr>
                      <th className="p-3">Ref ID</th>
                      <th className="p-3">Guest Name</th>
                      <th className="p-3">Room</th>
                      <th className="p-3">Dates & Nights</th>
                      <th className="p-3">Est. Total</th>
                      <th className="p-3">Contact</th>
                      <th className="p-3">Notes</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sand-200 bg-white">
                    {siteStore.reservations?.length === 0 ? (
                      <tr>
                        <td colSpan="7" className="p-6 text-center text-charcoal-muted italic">
                          No booking inquiries recorded yet.
                        </td>
                      </tr>
                    ) : (
                      siteStore.reservations?.map((res, idx) => (
                        <tr key={idx} className="hover:bg-sand-50 transition-colors">
                          <td className="p-3 font-mono font-bold text-laterite">{res.ref}</td>
                          <td className="p-3 font-semibold text-charcoal">{res.name}</td>
                          <td className="p-3">{res.roomName}</td>
                          <td className="p-3 whitespace-nowrap">
                            {res.dates} ({res.nights}n)
                          </td>
                          <td className="p-3 font-bold text-teal">₹{res.total.toLocaleString('en-IN')}</td>
                          <td className="p-3 text-[11px]">{res.phone}</td>
                          <td className="p-3 text-[11px] text-charcoal-muted max-w-xs truncate" title={res.notes}>
                            {res.notes}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 5: SETTINGS */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div>
                <h4 className="font-serif text-base sm:text-lg font-bold text-teal">Host Contact & Security Settings</h4>
                <p className="text-xs text-charcoal-muted">Configure WhatsApp number, direct contact information, and portal password.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
                <div>
                  <label className="block text-xs font-bold text-charcoal mb-1">
                    WhatsApp Number (For Guest Booking Messages) *
                  </label>
                  <input
                    type="text"
                    value={settingWa}
                    onChange={(e) => setSettingWa(e.target.value)}
                    placeholder="919495012345"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 text-xs bg-sand-50 font-mono font-bold text-emerald-700"
                  />
                  <span className="text-[10px] text-charcoal-muted block mt-1">Country code + 10 digits without '+' (e.g. 919495012345)</span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-charcoal mb-1">Display Phone Number</label>
                  <input
                    type="text"
                    value={settingPhone}
                    onChange={(e) => setSettingPhone(e.target.value)}
                    placeholder="+91 94950 12345"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 text-xs bg-sand-50 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-charcoal mb-1">Display Email</label>
                  <input
                    type="email"
                    value={settingEmail}
                    onChange={(e) => setSettingEmail(e.target.value)}
                    placeholder="stay@perchbythesea.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 text-xs bg-sand-50 font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-charcoal mb-1">Update Admin Password</label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Leave blank to keep current"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-sand-300 text-xs bg-sand-50"
                  />
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between border-t border-sand-200">
                <button
                  type="button"
                  onClick={onFactoryReset}
                  className="px-4 py-2 rounded-xl border border-rose-300 text-rose-700 hover:bg-rose-50 text-xs font-semibold transition-colors"
                >
                  Reset All to Defaults
                </button>
                <button
                  type="button"
                  onClick={handleSaveSettingsClick}
                  className="px-6 py-2.5 rounded-xl bg-teal hover:bg-teal-700 text-white font-bold text-xs shadow-md transition-colors flex items-center gap-2 min-h-[40px]"
                >
                  <Save className="w-4 h-4" /> Save Settings
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
