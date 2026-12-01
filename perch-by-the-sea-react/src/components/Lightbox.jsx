import React, { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Lightbox({ photo, currentIndex, totalCount, onClose, onPrev, onNext }) {
  const touchStartX = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.classList.add('overflow-hidden');

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('overflow-hidden');
    };
  }, [onClose, onPrev, onNext]);

  if (!photo) return null;

  const handleTouchStart = (e) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 40) {
      if (delta > 0) onNext();
      else onPrev();
    }
    touchStartX.current = null;
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-50 modal-backdrop flex flex-col justify-between p-3 sm:p-6 transition-all animate-in fade-in duration-200 touch-pan-y"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between text-white py-2 px-2 z-10">
        <div className="max-w-[70%] truncate">
          <h4 className="font-serif text-base sm:text-xl font-bold truncate">{photo.title}</h4>
          <span className="text-[10px] sm:text-xs text-sand-300 uppercase tracking-widest">{photo.category}</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs bg-white/20 backdrop-blur-md px-3 py-1 rounded-full font-mono">
            {currentIndex + 1} / {totalCount}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition-colors"
            aria-label="Close Lightbox"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>
      </div>

      {/* Main Image View */}
      <div className="flex-1 flex items-center justify-center p-2 sm:p-6 relative select-none">
        <button
          type="button"
          onClick={onPrev}
          className="absolute left-2 sm:left-6 p-2.5 sm:p-3 rounded-full bg-black/50 hover:bg-teal text-white transition-all transform hover:scale-110 z-20 min-h-[44px] min-w-[44px] flex items-center justify-center"
          aria-label="Previous Photo"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <img
          src={photo.src}
          alt={photo.title}
          className="max-h-[75vh] sm:max-h-[78vh] max-w-[92vw] sm:max-w-[85vw] object-contain rounded-2xl shadow-2xl transition-all duration-300"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80';
          }}
        />

        <button
          type="button"
          onClick={onNext}
          className="absolute right-2 sm:right-6 p-2.5 sm:p-3 rounded-full bg-black/50 hover:bg-teal text-white transition-all transform hover:scale-110 z-20 min-h-[44px] min-w-[44px] flex items-center justify-center"
          aria-label="Next Photo"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
      </div>

      {/* Bottom Hint */}
      <div className="text-center text-sand-300 text-[11px] sm:text-xs py-1 select-none">
        <span>Swipe or use left & right arrows to navigate • Esc to close</span>
      </div>
    </div>
  );
}
