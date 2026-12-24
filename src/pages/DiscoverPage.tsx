import {ArrowRight} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {DISCOVER_CHAPTERS} from '../data/content';
import {MEDIA} from '../data/assets';
import {UI} from '../data/translations';
import {ShyrdakBorderStrip} from '../components/KyrgyzOrnament';
import {SafeImage} from '../components/SafeImage';

export function DiscoverPage() {
  const {lang, navigate} = useApp();

  return (
    <div className="bg-earth-950 text-white">
      {/* Opening Cinematic Frame */}
      <section className="relative h-[82vh] min-h-[520px] flex items-center justify-center text-center overflow-hidden">
        <SafeImage
          src={MEDIA.heroMountains}
          alt={UI.home.discoverEyebrow[lang]}
          loading="eager"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-earth-950/60 via-earth-950/45 to-earth-950/85"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-3xl px-6 asyl-fade-up">
          <p className="text-xs sm:text-sm tracking-[0.28em] text-gold-400 font-semibold mb-4">
            DISCOVER KYRGYZSTAN
          </p>
          <h1
            className="font-display font-semibold leading-tight"
            style={{fontSize: 'clamp(2.5rem, 5.5vw, 4.8rem)'}}
          >
            {UI.hero.title[lang]}
          </h1>
          <p className="mt-5 text-base sm:text-lg text-white/80 max-w-xl mx-auto leading-relaxed">
            Explore the Mountains · Experience Nomadic Culture · Feel the Spirit of Kyrgyzstan
          </p>
        </div>
      </section>

      <ShyrdakBorderStrip heightClass="h-12 sm:h-16" />

      {/* Alternating Full-Width Story Bands */}
      <div className="divide-y divide-white/10">
        {DISCOVER_CHAPTERS.map((chapter, idx) => (
          <section
            key={chapter.id}
            className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          >
            <div
              className={`lg:col-span-7 overflow-hidden rounded-lg aspect-[16/10] bg-earth-900 ${
                idx % 2 === 1 ? 'lg:order-2' : ''
              }`}
            >
              <SafeImage
                src={chapter.image}
                alt={chapter.title[lang]}
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
              <p className="text-xs font-semibold text-gold-400 tabular-nums mb-3">
                0{idx + 1}.
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight">
                {chapter.title[lang]}
              </h2>
              <p className="mt-4 text-base text-white/75 leading-relaxed max-w-md">
                {chapter.subtitle[lang]}
              </p>
            </div>
          </section>
        ))}
      </div>

      {/* Finale */}
      <section className="relative py-28 overflow-hidden text-center border-t border-white/10">
        <SafeImage
          src={MEDIA.issykkulLake}
          alt={UI.discover.endTitle[lang]}
          className="absolute inset-0 w-full h-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-earth-950 via-earth-950/60 to-earth-950" aria-hidden="true" />
        <div className="relative z-10 max-w-2xl mx-auto px-6">
          <h2 className="font-display text-4xl sm:text-6xl font-semibold leading-tight">
            {UI.discover.endTitle[lang]}
          </h2>
          <div className="mt-9">
            <button
              onClick={() => navigate('tours')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-md bg-gold-500 text-earth-950 text-sm font-semibold hover:bg-gold-400 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{UI.discover.startBtn[lang]}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
