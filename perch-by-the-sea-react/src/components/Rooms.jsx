import React from 'react';
import { CalendarCheck2, Eye, Wind, Coffee, Wifi, Compass, Laptop, Trees, Bath, MessageCircle, ArrowRight, CalendarX } from 'lucide-react';

export default function Rooms({ siteStore, searchState, onBookRoomClick }) {
  const roomKeys = ['oceanfront', 'seabreeze', 'garden'];

  // Check whether dates overlap with room.bookedDates
  const isRoomBooked = (room) => {
    if (!room || !room.bookedDates || room.bookedDates.length === 0) return false;
    const inDate = new Date(searchState.checkin);
    const outDate = new Date(searchState.checkout);
    const cur = new Date(inDate);

    while (cur < outDate) {
      const year = cur.getFullYear();
      const month = String(cur.getMonth() + 1).padStart(2, '0');
      const day = String(cur.getDate()).padStart(2, '0');
      const str = `${year}-${month}-${day}`;
      if (room.bookedDates.includes(str)) return true;
      cur.setDate(cur.getDate() + 1);
    }
    return false;
  };

  const getAmenityIcon = (text) => {
    if (text.includes('Sea View')) return <Eye className="w-3.5 h-3.5 text-teal" />;
    if (text.includes('Air')) return <Wind className="w-3.5 h-3.5 text-teal" />;
    if (text.includes('Breakfast')) return <Coffee className="w-3.5 h-3.5 text-teal" />;
    if (text.includes('Wi-Fi')) return <Wifi className="w-3.5 h-3.5 text-teal" />;
    if (text.includes('Balcony')) return <Compass className="w-3.5 h-3.5 text-teal" />;
    if (text.includes('Desk')) return <Laptop className="w-3.5 h-3.5 text-teal" />;
    if (text.includes('Palm')) return <Trees className="w-3.5 h-3.5 text-teal" />;
    return <Bath className="w-3.5 h-3.5 text-teal" />;
  };

  return (
    <section id="rooms" className="py-16 sm:py-24 bg-sand-200/50 border-y border-sand-300/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-teal">Accommodations & Tariffs</span>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-charcoal tracking-tight mt-1.5">
              Beachfront Rooms & Ocean Suites
            </h2>
            <p className="text-charcoal-muted text-xs sm:text-base mt-2 max-w-xl leading-relaxed">
              Thoughtfully appointed with comfortable double beds, ensuite bathrooms, air conditioning, and soothing sea breezes.
            </p>
          </div>

          {/* Stay Summary Chip */}
          <div className="p-3 sm:p-3.5 rounded-2xl bg-white border border-sand-300 shadow-sm flex items-center gap-3 self-start md:self-auto">
            <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal flex items-center justify-center shrink-0">
              <CalendarCheck2 className="w-5 h-5" />
            </div>
            <div className="text-xs">
              <span className="text-charcoal-muted block">Selected Stay Dates:</span>
              <span className="font-bold text-teal text-xs sm:text-sm">
                {searchState.checkin} to {searchState.checkout} ({searchState.nights} Night{searchState.nights > 1 ? 's' : ''})
              </span>
            </div>
          </div>
        </div>

        {/* 3 Room Cards Grid (Responsive 1 col mobile, 2 col tablet, 3 col desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {roomKeys.map((key) => {
            const room = siteStore.rooms[key];
            if (!room) return null;
            const booked = isRoomBooked(room);
            const totalTariff = room.rate * searchState.nights;
            const imgSrc = siteStore.media[`room_${key}`];

            return (
              <div
                key={key}
                className="room-card bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-sand-300 flex flex-col group"
              >
                {/* Room Image */}
                <div className="relative h-60 sm:h-64 overflow-hidden bg-sand-200">
                  <img
                    src={imgSrc}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => {
                      e.target.src = 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80';
                    }}
                  />
                  {/* Badge */}
                  <span className="absolute top-4 left-4 bg-teal/95 backdrop-blur-md text-white text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    {room.badge}
                  </span>

                  {/* Status Badge */}
                  <span
                    className={`absolute top-4 right-4 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-sm ${
                      booked ? 'bg-rose-700/95 backdrop-blur-md' : 'bg-emerald-600/95 backdrop-blur-md'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full bg-white ${!booked ? 'animate-pulse' : ''}`}></span>
                    {booked ? 'Dates Unavailable' : 'Available'}
                  </span>
                </div>

                {/* Room Details */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-charcoal mb-2">
                      {room.name}
                    </h3>
                    <p className="text-charcoal-muted text-xs sm:text-sm mb-4 leading-relaxed line-clamp-3">
                      {room.desc}
                    </p>

                    {/* Amenities */}
                    <div className="grid grid-cols-2 gap-2 text-xs text-charcoal-muted py-3 border-y border-sand-200">
                      {room.amenities ? (
                        room.amenities.map((amenity, idx) => (
                          <span key={idx} className="flex items-center gap-1.5">
                            {getAmenityIcon(amenity)}
                            <span>{amenity}</span>
                          </span>
                        ))
                      ) : (
                        <>
                          <span className="flex items-center gap-1.5"><Eye className="w-3.5 h-3.5 text-teal" /> Sea View</span>
                          <span className="flex items-center gap-1.5"><Wind className="w-3.5 h-3.5 text-teal" /> AC</span>
                          <span className="flex items-center gap-1.5"><Coffee className="w-3.5 h-3.5 text-teal" /> B&B Breakfast</span>
                          <span className="flex items-center gap-1.5"><Wifi className="w-3.5 h-3.5 text-teal" /> Wi-Fi</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Price & Single WhatsApp CTA */}
                  <div className="pt-2 space-y-3.5">
                    <div className="flex items-baseline justify-between">
                      <div>
                        <span className="text-[11px] text-charcoal-muted block font-medium">Nightly Tariff</span>
                        <div className="text-2xl font-bold text-teal">
                          ₹{room.rate.toLocaleString('en-IN')}{' '}
                          <span className="text-xs font-normal text-charcoal-muted">/ night</span>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-charcoal-muted uppercase tracking-wider block font-medium">
                          Stay Total
                        </span>
                        <div className="text-sm font-bold text-laterite">
                          ₹{totalTariff.toLocaleString('en-IN')} for {searchState.nights}n
                        </div>
                      </div>
                    </div>

                    {/* Single Prominent WhatsApp CTA */}
                    <button
                      type="button"
                      onClick={() => onBookRoomClick(key)}
                      className={`w-full py-3.5 px-4 rounded-xl text-white font-bold text-sm tracking-wide shadow-md transition-all flex items-center justify-center gap-2 group min-h-[44px] ${
                        booked
                          ? 'bg-sand-400 hover:bg-sand-500'
                          : 'bg-emerald-600 hover:bg-emerald-700 active:scale-[0.99] hover:shadow-emerald-900/30'
                      }`}
                    >
                      {booked ? (
                        <>
                          <CalendarX className="w-4 h-4" />
                          <span>Dates Booked • Inquire on WhatsApp</span>
                        </>
                      ) : (
                        <>
                          <MessageCircle className="w-4 h-4" />
                          <span>Book on WhatsApp</span>
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
