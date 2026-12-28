import {MapPin} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {MEDIA} from '../data/assets';
import {UI} from '../data/translations';
import {SafeImage} from './SafeImage';

/** Tilted photo cards beside the hero title; a compact grid on phones. */
export function HeroCards() {
  const {lang} = useApp();
  const cards = [
    {src: MEDIA.karakolPeak, label: UI.hero.cardPeak[lang], place: 'lg:top-0 lg:left-0 lg:w-[48%] -rotate-4', delay: '0s'},
    {src: MEDIA.songKulYurts, label: UI.hero.cardYurts[lang], place: 'lg:top-[7%] lg:right-0 lg:w-[43%] rotate-4', delay: '-2.5s'},
    {src: MEDIA.mountainRiver, label: UI.hero.cardRiver[lang], place: 'lg:bottom-0 lg:left-[3%] lg:w-[46%] rotate-2', delay: '-5s'},
    {src: MEDIA.horses, label: UI.hero.cardCanyon[lang], place: 'lg:bottom-[5%] lg:right-0 lg:w-[43%] -rotate-3', delay: '-3.7s'},
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 lg:block lg:relative lg:h-[440px] xl:h-[500px]">
      {cards.map((card) => (
        <figure key={card.src} className={`relative lg:absolute ${card.place}`}>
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
