import {MapPin} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {MEDIA} from '../data/assets';
import {UI} from '../data/translations';
import {SafeImage} from './SafeImage';

/** Tilted photo cards beside the hero title; a compact grid on phones. */
export function HeroCards() {
  const {lang} = useApp();
  const cards = [
    {src: MEDIA.karakolPeak, label: UI.hero.cardPeak[lang], tilt: '-rotate-4 lg:-rotate-2', delay: '0s'},
    {src: MEDIA.songKulYurts, label: UI.hero.cardYurts[lang], tilt: 'rotate-4 lg:rotate-2', delay: '-2.5s'},
    {src: MEDIA.mountainRiver, label: UI.hero.cardRiver[lang], tilt: 'rotate-2', delay: '-5s'},
    {src: MEDIA.horses, label: UI.hero.cardCanyon[lang], tilt: '-rotate-3 lg:-rotate-2', delay: '-3.7s'},
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 lg:grid-cols-2 lg:gap-x-5 lg:gap-y-7">
      {cards.map((card) => (
        <figure key={card.src} className={`relative ${card.tilt}`}>
          <div
            className="asyl-hero-card relative aspect-[3/2] sm:aspect-[4/3] overflow-hidden rounded-xl lg:rounded-2xl border-3 lg:border-[6px] border-white bg-white shadow-2xl"
            style={{animationDelay: card.delay}}
          >
            <SafeImage src={card.src} alt={card.label} className="w-full h-full object-cover" />
            <figcaption className="absolute start-1.5 bottom-1.5 lg:start-3 lg:bottom-3 inline-flex items-center gap-1.5 px-2 py-1 lg:px-3.5 lg:py-1.5 rounded-full bg-white text-[#0b2a55] text-[11px] lg:text-sm font-bold shadow-md">
              <MapPin className="hidden lg:block w-3.5 h-3.5 text-ethno-crimson" />
              {card.label}
            </figcaption>
          </div>
        </figure>
      ))}
    </div>
  );
}
