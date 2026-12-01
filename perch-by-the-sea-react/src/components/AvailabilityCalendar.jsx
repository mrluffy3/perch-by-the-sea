import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function AvailabilityCalendar({ siteStore, searchState, onSelectDate }) {
  const [selectedRoomId, setSelectedRoomId] = useState('oceanfront');
  const [calDate, setCalDate] = useState(new Date(2026, 11, 1)); // December 2026

  const room = siteStore.rooms[selectedRoomId];
  const year = calDate.getFullYear();
  const month = calDate.getMonth();

  const handlePrevMonth = () => {
    setCalDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCalDate(new Date(year, month + 1, 1));
  };

  const monthName = calDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  const firstDayIndex = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days = [];
  for (let i = 0; i < firstDayIndex; i++) {
    days.push({ empty: true, id: `empty-${i}` });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const d = new Date(year, month, day);
    const mStr = String(month + 1).padStart(2, '0');
    const dStr = String(day).padStart(2, '0');
    const dateStr = `${year}-${mStr}-${dStr}`;

    const isBooked = room?.bookedDates?.includes(dateStr);
    const isSelected = dateStr === searchState.checkin || dateStr === searchState.checkout;

    days.push({
      empty: false,
      day,
      dateStr,
      isBooked,
      isSelected
    });
  }

  return (
    <div className="mt-12 sm:mt-16 bg-white rounded-3xl p-5 sm:p-10 border border-sand-300 shadow-md max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-sand-200">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-teal">Live Monthly Schedule</span>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-charcoal mt-1">
            Interactive Room Availability Calendar
          </h3>
          <p className="text-xs sm:text-sm text-charcoal-muted mt-1">
            Select a room to view available dates (green) and reserved dates (strikethrough). Click any available date to set check-in.
          </p>
        </div>

        {/* Room Switcher Pills (Horizontally scrollable on mobile) */}
        <div className="flex overflow-x-auto no-scrollbar gap-2 pb-1 sm:pb-0">
          {[
            { id: 'oceanfront', label: 'Oceanfront Verandah' },
            { id: 'seabreeze', label: 'Sea Breeze Balcony' },
            { id: 'garden', label: 'Garden Palm Cottage' }
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedRoomId(item.id)}
              className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap min-h-[40px] ${
                selectedRoomId === item.id
                  ? 'bg-teal text-white shadow-sm'
                  : 'bg-sand-100 text-charcoal hover:bg-sand-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Month Navigation & Grid */}
      <div className="mt-6 max-w-lg mx-auto">
        <div className="flex items-center justify-between mb-4">
          <button
            type="button"
            onClick={handlePrevMonth}
            className="p-2 rounded-xl hover:bg-sand-100 text-charcoal transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
            aria-label="Previous Month"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h4 className="font-serif text-base sm:text-lg font-bold text-charcoal">{monthName}</h4>
          <button
            type="button"
            onClick={handleNextMonth}
            className="p-2 rounded-xl hover:bg-sand-100 text-charcoal transition-colors min-h-[40px] min-w-[40px] flex items-center justify-center"
            aria-label="Next Month"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Weekday Headers */}
        <div className="grid grid-cols-7 gap-1 text-center text-[10px] sm:text-[11px] font-bold text-charcoal-muted uppercase tracking-wider mb-2">
          <div>Su</div><div>Mo</div><div>Tu</div><div>We</div><div>Th</div><div>Fr</div><div>Sa</div>
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-7 gap-1 sm:gap-1.5 text-center text-xs">
          {days.map((item, idx) => {
            if (item.empty) {
              return <div key={item.id} className="h-9 sm:h-10"></div>;
            }

            if (item.isBooked) {
              return (
                <button
                  key={idx}
                  type="button"
                  disabled
                  className="h-9 sm:h-10 rounded-xl flex flex-col items-center justify-center font-semibold date-booked text-gray-400 bg-gray-100 cursor-not-allowed text-xs"
                >
                  <span>{item.day}</span>
                </button>
              );
            }

            if (item.isSelected) {
              return (
                <button
                  key={idx}
                  type="button"
                  className="h-9 sm:h-10 rounded-xl flex flex-col items-center justify-center font-bold bg-teal text-white shadow-md ring-2 ring-teal-600 scale-105 text-xs"
                >
                  <span>{item.day}</span>
                  <span className="w-1 h-1 rounded-full bg-amber-300 mt-0.5"></span>
                </button>
              );
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => onSelectDate(item.dateStr)}
                className="h-9 sm:h-10 rounded-xl flex flex-col items-center justify-center font-semibold bg-teal-50/70 text-teal hover:bg-teal hover:text-white cursor-pointer transition-colors text-xs active:scale-95"
              >
                <span>{item.day}</span>
                <span className="w-1 h-1 rounded-full bg-emerald-500 mt-0.5"></span>
              </button>
            );
          })}
        </div>

        {/* Legend */}
        <div className="mt-6 pt-4 border-t border-sand-200 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-charcoal-muted">
          <span className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-lg bg-teal/15 text-teal border border-teal/40 flex items-center justify-center font-bold text-[9px]">
              ✓
            </span>
            <span>Available Date</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-lg bg-sand-200 text-charcoal-muted line-through flex items-center justify-center text-[9px]">
              ✕
            </span>
            <span>Booked / Reserved</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-lg bg-teal text-white flex items-center justify-center text-[9px]">
              ●
            </span>
            <span>Your Selection</span>
          </span>
        </div>
      </div>
    </div>
  );
}
