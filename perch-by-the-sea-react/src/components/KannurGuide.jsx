import React from 'react';
import { Compass, Car, Landmark, Footprints } from 'lucide-react';

export default function KannurGuide() {
  const guideCards = [
    {
      title: 'Theyyam Performances',
      tag: 'Sacred Ritual',
      tagColor: 'bg-laterite text-white',
      img: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=600&q=80',
      desc: 'Experience the ancient, trance-like sacred dance rituals, vibrant red face paint, and fire blessings at village temples across Kannur (Oct to May).',
      highlight: 'Host can guide schedule',
      icon: <Compass className="w-3.5 h-3.5" />
    },
    {
      title: 'Muzhappilangad Beach',
      tag: '18 km from Stay',
      tagColor: 'bg-teal text-white',
      img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&q=80',
      desc: "Asia's longest drive-in beach stretching 4 km of hard-packed golden sand. Drive cars or bikes directly alongside splashing Arabian Sea waves.",
      highlight: '25 mins drive',
      icon: <Car className="w-3.5 h-3.5" />
    },
    {
      title: 'St. Angelo Fort',
      tag: '4 km from Stay',
      tagColor: 'bg-charcoal text-white',
      img: 'https://images.unsplash.com/photo-1589182373726-e4f658ab50f0?w=600&q=80',
      desc: "Magnificent 1505 Portuguese seaside stone fort overlooking Mopla Bay fishing harbor and Kannur's historic striped lighthouse.",
      highlight: '10 mins auto-rickshaw',
      icon: <Landmark className="w-3.5 h-3.5" />
    },
    {
      title: 'Adikadalayi Sunset Walk',
      tag: '0 Meters Away',
      tagColor: 'bg-emerald-600 text-white',
      img: 'https://q-xx.bstatic.com/xdata/images/hotel/max1024x768/352896520.jpg?k=ec8d5d02499b33573dc9b4bf30d87d8615a44478c21b8420c36010ed198482dc&o=',
      desc: 'A serene, uncrowded fishing beach right outside the homestay gate. Watch playful dolphins surfacing at sunrise and colorful traditional wooden catamarans.',
      highlight: 'At your doorstep',
      icon: <Footprints className="w-3.5 h-3.5" />
    }
  ];

  return (
    <section id="kannur" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
        <span className="text-xs font-bold uppercase tracking-widest text-teal">Land of Looms & Lores</span>
        <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-charcoal tracking-tight mt-1.5">
          Explore Magical Kannur
        </h2>
        <p className="text-charcoal-muted text-xs sm:text-base mt-3 leading-relaxed">
          From ancient mystical fire rituals to Asia's longest drive-in beach, North Kerala offers vibrant living heritage untouched by mass tourism.
        </p>
      </div>

      {/* 4 Cards (Responsive 1 col mobile, 2 col tablet, 4 col desktop) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {guideCards.map((card, idx) => (
          <div
            key={idx}
            className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-sand-300 group flex flex-col"
          >
            <div className="h-48 overflow-hidden relative bg-sand-200">
              <img
                src={card.img}
                alt={card.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&q=80';
                }}
              />
              <span className={`absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider ${card.tagColor}`}>
                {card.tag}
              </span>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h4 className="font-serif text-lg font-bold text-charcoal group-hover:text-laterite transition-colors">
                  {card.title}
                </h4>
                <p className="text-xs text-charcoal-muted mt-2 leading-relaxed">
                  {card.desc}
                </p>
              </div>
              <span className="text-[11px] font-semibold text-teal mt-4 flex items-center gap-1">
                {card.icon} {card.highlight}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
