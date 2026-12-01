import React, { useState } from 'react';
import { X, MessageCircle, ArrowRight } from 'lucide-react';

export default function WhatsAppBookingModal({
  room,
  searchState,
  siteStore,
  onClose,
  onConfirmReservation
}) {
  const [pickupAddon, setPickupAddon] = useState(false);
  const [dinnerAddon, setDinnerAddon] = useState(false);
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [guestNotes, setGuestNotes] = useState('');

  if (!room) return null;

  const nights = searchState.nights || 2;
  const guests = parseInt(searchState.guests, 10) || 2;
  const roomTariff = room.rate * nights;
  const pickupCost = pickupAddon ? 1200 : 0;
  const dinnerCost = dinnerAddon ? 850 * guests : 0;

  const subtotal = roomTariff + pickupCost + dinnerCost;
  const gst = Math.round(subtotal * 0.12);
  const grandTotal = subtotal + gst;

  const handleSend = () => {
    const name = guestName.trim() || 'Guest';
    const phone = guestPhone.trim() || 'Not specified';
    const refCode = `PBS-2026-${Math.floor(100 + Math.random() * 900)}`;

    let addonsText = '';
    if (pickupAddon) addonsText += '\n• Kannur Airport Cab Pickup (+₹1,200)';
    if (dinnerAddon) addonsText += `\n• Malabar Seafood Dinner (${guests} guests, +₹${dinnerCost.toLocaleString('en-IN')})`;
    if (!addonsText) addonsText = ' None (Room & B&B Breakfast only)';

    const newInquiry = {
      ref: refCode,
      name,
      phone,
      email: 'via WhatsApp',
      roomId: room.id,
      roomName: room.name,
      dates: `${searchState.checkin} to ${searchState.checkout}`,
      nights,
      guests,
      total: grandTotal,
      notes: guestNotes || 'WhatsApp Direct Booking'
    };

    onConfirmReservation(newInquiry);

    const message = 
`🌊 *RESERVATION INQUIRY - PERCH BY THE SEA*
--------------------------------------------
*Booking Ref:* ${refCode}
*Guest Name:* ${name}
*Phone / WhatsApp:* ${phone}
*Selected Room:* ${room.name}
*Check-in Date:* ${searchState.checkin}
*Check-out Date:* ${searchState.checkout}
*Duration:* ${nights} Night(s)
*Guests:* ${guests} Guest(s)
--------------------------------------------
*Selected Add-ons:*${addonsText}
*Estimated Tariff:* ₹${grandTotal.toLocaleString('en-IN')} (incl. 12% GST)
*Breakfast:* Complimentary Daily Kerala B&B
--------------------------------------------
*Special Requests / Notes:*
${guestNotes || 'None'}
--------------------------------------------
Please confirm availability and share bank / UPI booking details. Thank you!`;

    const hostWa = siteStore.settings?.whatsapp || '919495012345';
    const url = `https://wa.me/${hostWa}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 modal-backdrop flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full max-h-[92dvh] flex flex-col overflow-hidden shadow-2xl border border-sand-300 my-auto">
        {/* Modal Header */}
        <div className="bg-teal text-white p-5 sm:p-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5 text-emerald-300" />
            </div>
            <div>
              <h3 className="font-serif text-lg sm:text-xl font-bold">Book on WhatsApp</h3>
              <p className="text-xs text-teal-100">Direct booking with host • Instant availability confirmation</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-white/80 hover:text-white p-2 rounded-xl hover:bg-white/10 transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-5 text-charcoal flex-1 overflow-y-auto">
          {/* Room & Dates Summary */}
          <div className="p-4 rounded-2xl bg-sand-100 border border-sand-300 space-y-1.5">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-sm text-teal">{room.name}</h4>
              <span className="text-xs font-bold text-laterite">₹{room.rate.toLocaleString('en-IN')} / night</span>
            </div>
            <p className="text-xs text-charcoal-muted">
              Check-in: {searchState.checkin} | Check-out: {searchState.checkout} ({nights} Night{nights > 1 ? 's' : ''}, {guests} Guests)
            </p>
          </div>

          {/* Add-ons */}
          <div className="space-y-2.5">
            <h5 className="text-xs font-bold uppercase tracking-wider text-charcoal-muted">Optional Homestay Add-ons</h5>
            
            <label className="flex items-start gap-3 p-3 rounded-xl border border-sand-300 hover:border-teal bg-white cursor-pointer transition-colors">
              <input
                type="checkbox"
                checked={pickupAddon}
                onChange={(e) => setPickupAddon(e.target.checked)}
                className="mt-0.5 rounded text-teal focus:ring-teal cursor-pointer"
              />
              <div className="text-xs flex-1">
                <span className="font-bold text-charcoal block">Kannur Int'l Airport Cab Pickup (+₹1,200)</span>
                <span className="text-charcoal-muted text-[11px]">Direct taxi from CNN airport arrival hall to the homestay doorstep.</span>
              </div>
            </label>

            <label className="flex items-start gap-3 p-3 rounded-xl border border-sand-300 hover:border-teal bg-white cursor-pointer transition-colors">
              <input
                type="checkbox"
                checked={dinnerAddon}
                onChange={(e) => setDinnerAddon(e.target.checked)}
                className="mt-0.5 rounded text-teal focus:ring-teal cursor-pointer"
              />
              <div className="text-xs flex-1">
                <span className="font-bold text-charcoal block">Home-Cooked Malabar Seafood Dinner</span>
                <span className="text-charcoal-muted text-[11px]">
                  +₹{(850 * guests).toLocaleString('en-IN')} (₹850 × {guests} guests). Daily fresh catch with coastal spices.
                </span>
              </div>
            </label>
          </div>

          {/* Itemized Calculation */}
          <div className="p-4 rounded-2xl bg-teal-50/60 border border-teal-200/80 space-y-2 text-xs">
            <div className="flex justify-between text-charcoal-muted">
              <span>Room Tariff (₹{room.rate.toLocaleString('en-IN')} × {nights} nights)</span>
              <span className="font-semibold text-charcoal">₹{roomTariff.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between text-emerald-700">
              <span>Kerala Bed & Breakfast (Complimentary)</span>
              <span className="font-bold">FREE (₹0)</span>
            </div>
            {pickupAddon && (
              <div className="flex justify-between text-charcoal-muted">
                <span>Kannur Airport Cab Pickup</span>
                <span className="font-semibold text-charcoal">₹1,200</span>
              </div>
            )}
            {dinnerAddon && (
              <div className="flex justify-between text-charcoal-muted">
                <span>Malabar Seafood Dinner ({guests} guests)</span>
                <span className="font-semibold text-charcoal">₹{dinnerCost.toLocaleString('en-IN')}</span>
              </div>
            )}
            <div className="flex justify-between text-charcoal-muted">
              <span>Government GST (12%)</span>
              <span className="font-semibold text-charcoal">₹{gst.toLocaleString('en-IN')}</span>
            </div>
            <div className="pt-2 border-t border-teal-200 flex justify-between text-sm font-bold text-teal">
              <span>Total Estimated Tariff</span>
              <span className="text-base text-laterite">₹{grandTotal.toLocaleString('en-IN')}</span>
            </div>
          </div>

          {/* Guest Details */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold uppercase tracking-wider text-charcoal-muted">Your Contact Information</h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-charcoal mb-1">Your Full Name *</label>
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g. Aditi Sharma"
                  className="w-full px-3 py-2 rounded-xl border border-sand-300 text-xs bg-sand-50 focus:ring-2 focus:ring-teal outline-none min-h-[40px]"
                  required
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-charcoal mb-1">Phone / WhatsApp Number *</label>
                <input
                  type="tel"
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder="e.g. +91 98765 43210"
                  className="w-full px-3 py-2 rounded-xl border border-sand-300 text-xs bg-sand-50 focus:ring-2 focus:ring-teal outline-none min-h-[40px]"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-charcoal mb-1">Special Requests (Optional)</label>
              <input
                type="text"
                value={guestNotes}
                onChange={(e) => setGuestNotes(e.target.value)}
                placeholder="e.g. Arriving around 3 PM, ground floor room preferred"
                className="w-full px-3 py-2 rounded-xl border border-sand-300 text-xs bg-sand-50 focus:ring-2 focus:ring-teal outline-none min-h-[40px]"
              />
            </div>
          </div>

          {/* Action CTA */}
          <div className="pt-2">
            <button
              type="button"
              onClick={handleSend}
              className="w-full py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] text-white font-bold text-sm shadow-lg hover:shadow-emerald-900/30 transition-all flex items-center justify-center gap-2 group min-h-[48px]"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Send Booking on WhatsApp</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <p className="text-[11px] text-center text-charcoal-muted mt-2">
              Opens official WhatsApp directly. No advance payment required online.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
