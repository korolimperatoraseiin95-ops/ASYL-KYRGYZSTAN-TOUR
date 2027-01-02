import {ArrowRight, Instagram, MapPin, Map as MapIcon, Play} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {MEDIA} from '../data/assets';
import {DESTINATIONS} from '../data/destinations';
import {UI} from '../data/translations';
import {HeroCards} from '../components/HeroCards';
import {HeroScene} from '../components/HeroScene';
import {SafeImage} from '../components/SafeImage';
import {
  EthnoCardCorners,
  KyrgyzDivider,
  ShyrdakBorderStrip,
  ShyrdakMedallion,
  TumarStrip,
  TundukEmblem,
} from '../components/KyrgyzOrnament';

export function HomePage() {
  const {lang, navigate, tours, adminState, setIsInstagramOpen} = useApp();

  const featuredDestinations = DESTINATIONS.slice(0, 6);
  const featuredTours = tours.filter((t) => t.featured).slice(0, 3);
  const previewPhotos = adminState.gallery.slice(0, 4);

  return (
    <div className="ethno-felt-light">
      {/* Hero */}
      <section className="relative min-h-[92vh] flex items-end lg:items-center overflow-hidden bg-[#0a2348]">
        <HeroScene alt={UI.hero.sceneAlt[lang]} />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#04122b]/70 via-[#04122b]/30 to-transparent lg:bg-gradient-to-r lg:from-[#04122b]/62 lg:via-[#04122b]/18 lg:to-transparent"
          aria-hidden="true"
        />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-28 lg:pt-24 lg:pb-14 grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-8 items-center">
          <div className="lg:col-span-7 text-white asyl-fade-up">
            <p className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/40 bg-[#0d3a75]/70 text-xs font-semibold tracking-[0.16em]">
              <MapPin className="w-3.5 h-3.5" />
              DISCOVER KYRGYZSTAN
            </p>
            <h1
              className="mt-5 font-bold leading-[1.06] tracking-tight [text-shadow:0_3px_24px_rgb(4_18_43/0.55)]"
              style={{fontSize: 'clamp(2.4rem, 5.4vw, 4.9rem)'}}
            >
              {UI.hero.sceneTitle[lang]}{' '}
              <span className="inline-block text-[#7fe3d4]">{UI.hero.sceneTitleAccent[lang]}</span>
            </h1>
            <p className="mt-5 text-base sm:text-xl text-white/95 leading-relaxed max-w-lg [text-shadow:0_2px_12px_rgb(4_18_43/0.7)]">
              {UI.hero.sceneSubtitle[lang]}
            </p>
            <button
              onClick={() => navigate('tours')}
              className="mt-7 inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-white text-[#0b2a55] text-base font-bold shadow-xl hover:bg-[#d9f7f1] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{UI.hero.sceneCta[lang]}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
          <div className="lg:col-span-5">
            <HeroCards />
          </div>
        </div>
      </section>
      <ShyrdakBorderStrip heightClass="h-12 sm:h-16" />

      {/* Popular Destinations (compact asymmetric grid) */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="ethno-title font-display text-3xl sm:text-4xl font-semibold text-earth-900">
              {UI.home.destinationsTitle[lang]}
            </h2>
            <p className="mt-2 text-sm text-earth-800/70 max-w-lg">
              {UI.home.destinationsSubtitle[lang]}
            </p>
          </div>
          <button
            onClick={() => navigate('map')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-earth-900 hover:text-ethno-indigo transition-colors cursor-pointer whitespace-nowrap"
          >
            <MapIcon className="w-4 h-4 text-gold-600" />
            <span>{UI.home.viewMap[lang]}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredDestinations.map((dest, idx) => (
            <button
              key={dest.id}
              onClick={() => navigate('tours', {destination: dest.id})}
              className={`group relative overflow-hidden rounded-lg text-start cursor-pointer aspect-[4/3] bg-earth-900 border border-gold-500/20 ${
                [0, 3, 4].includes(idx) ? 'lg:col-span-2 lg:aspect-auto' : ''
              }`}
            >
              <SafeImage
                src={dest.image}
                alt={dest.name[lang]}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-earth-950/85 via-earth-950/20 to-transparent"
                aria-hidden="true"
              />
              <div className="relative z-10 h-full p-5 sm:p-6 flex flex-col justify-end text-white">
                <p className="text-xs text-white/75 mb-1">
                  {dest.regionLabel[lang]} <span aria-hidden="true">·</span>{' '}
                  <span className="tabular-nums">{dest.altitude}</span>
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold leading-tight">
                  {dest.name[lang]}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <KyrgyzDivider />
      </div>

      {/* Featured Tours */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="ethno-title font-display text-3xl sm:text-4xl font-semibold text-earth-900">
              {UI.home.toursTitle[lang]}
            </h2>
            <p className="mt-2 text-sm text-earth-800/70 max-w-lg">
              {UI.home.toursSubtitle[lang]}
            </p>
          </div>
          <button
            onClick={() => navigate('tours')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-earth-900 hover:text-ethno-indigo transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>{UI.home.allTours[lang]}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {featuredTours.map((tour) => (
            <article
              key={tour.id}
              className="group relative flex flex-col border border-gold-500/25 rounded-lg overflow-hidden bg-white hover:border-gold-600/60 transition-colors"
            >
              <button
                onClick={() => navigate('tour-detail', {tourSlug: tour.slug})}
                className="relative aspect-[4/3] overflow-hidden cursor-pointer bg-felt-wool"
              >
                <SafeImage
                  src={tour.image}
                  alt={tour.title[lang]}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </button>
              <TumarStrip />
              <div className="p-5 flex-1 flex flex-col">
                <p className="text-xs text-earth-800/60 mb-2">
                  <span>{UI.tours.regions[tour.region][lang]}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="tabular-nums">
                    {tour.durationDays} {UI.tours.days[lang]}
                  </span>
                  <span aria-hidden="true"> · </span>
                  <span>{UI.tours.categories[tour.category][lang]}</span>
                </p>
                <h3 className="font-display text-2xl font-semibold text-earth-900 leading-snug">
                  {tour.title[lang]}
                </h3>
                <p className="mt-2 text-sm text-earth-800/75 leading-relaxed line-clamp-2 flex-1">
                  {tour.shortDescription[lang]}
                </p>
                <div className="mt-5 pt-4 border-t border-earth-900/10 flex items-center justify-between gap-4">
                  <span className="text-xs text-earth-800/60 truncate">
                    {tour.priceNote || UI.tours.priceOnRequest[lang]}
                  </span>
                  <button
                    onClick={() => navigate('tour-detail', {tourSlug: tour.slug})}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-earth-900 hover:text-gold-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{UI.tours.details[lang]}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Culture Teaser Split */}
      <section className="shyrdak-pattern-bg border-y border-gold-500/25">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="relative lg:col-span-6 overflow-hidden rounded-lg min-h-[300px] border border-gold-500/30 p-2 bg-white">
            <div className="relative w-full h-full overflow-hidden rounded">
              <SafeImage
                src={MEDIA.yurtInterior}
                alt={UI.home.cultureTitle[lang]}
                className="w-full h-full object-cover"
              />
            </div>
            <EthnoCardCorners />
          </div>
          <div className="relative lg:col-span-6 flex flex-col justify-center rounded-lg border border-gold-500/25 bg-white/85 p-8 sm:p-10">
            <EthnoCardCorners />
            <div className="flex items-center gap-2.5 text-ethno-crimson mb-3">
              <TundukEmblem className="w-5 h-5 text-gold-600" />
              <p className="text-xs font-semibold tracking-wide">
                Experience Nomadic Culture
              </p>
            </div>
            <h2 className="ethno-title font-display text-3xl sm:text-4xl font-semibold text-earth-900 leading-tight">
              {UI.home.cultureTitle[lang]}
            </h2>
            <p className="mt-4 text-base text-earth-800/80 leading-relaxed max-w-lg">
              {UI.home.cultureDesc[lang]}
            </p>
            <div className="mt-7">
              <button
                onClick={() => navigate('culture')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-ethno-crimson text-gold-100 border border-gold-500/40 text-sm font-semibold hover:bg-ethno-wine transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{UI.home.cultureCta[lang]}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <ShyrdakBorderStrip heightClass="h-10 sm:h-12" />

      {/* Discover Kyrgyzstan Compact Cinematic Banner */}
      <section className="relative py-24 sm:py-28 overflow-hidden bg-earth-950">
        <SafeImage
          src={MEDIA.songKulYurts}
          alt={UI.home.discoverTitle[lang]}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 bg-earth-950/60"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center text-white">
          <div className="flex justify-center mb-4">
            <ShyrdakMedallion className="w-20 h-20 text-gold-400" />
          </div>
          <p className="text-xs font-semibold tracking-[0.22em] text-gold-400 mb-4">
            {UI.home.discoverEyebrow[lang]}
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-semibold leading-tight">
            {UI.home.discoverTitle[lang]}
          </h2>
          <div className="mt-8">
            <button
              onClick={() => navigate('discover')}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-md bg-white text-earth-900 text-sm font-semibold hover:bg-gold-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{UI.home.discoverCta[lang]}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        </div>
      </section>

      <ShyrdakBorderStrip heightClass="h-10 sm:h-12" />

      {/* Compact Travel Photos + Instagram Video Trigger + About */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <h2 className="ethno-title font-display text-3xl sm:text-4xl font-semibold text-earth-900">
            {UI.home.galleryTitle[lang]}
          </h2>
          <div className="flex items-center gap-5">
            <button
              onClick={() => setIsInstagramOpen(true)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-earth-900 hover:text-gold-600 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Play className="w-4 h-4 text-gold-600" />
              <span>{UI.home.watchVideos[lang]}</span>
            </button>
            <button
              onClick={() => navigate('gallery')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-earth-800/75 hover:text-earth-900 transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{UI.home.galleryCta[lang]}</span>
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {previewPhotos.map((photo) => (
            <button
              key={photo.id}
              onClick={() => navigate('gallery')}
              className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-felt-wool cursor-pointer"
            >
              <SafeImage
                src={photo.src}
                alt={photo.title[lang]}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>

        <KyrgyzDivider className="my-16" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <h2 className="ethno-title font-display text-3xl sm:text-4xl font-semibold text-earth-900">
              {UI.home.aboutTitle[lang]}
            </h2>
            <p className="mt-4 text-base text-earth-800/80 leading-relaxed max-w-2xl">
              {UI.home.aboutDesc[lang]}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <button
                onClick={() => navigate('about')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-earth-900 hover:text-ethno-indigo transition-colors cursor-pointer"
              >
                <span>{UI.home.moreAbout[lang]}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>
              <button
                onClick={() => setIsInstagramOpen(true)}
                className="inline-flex items-center gap-1.5 text-sm text-earth-800/70 hover:text-earth-900 transition-colors cursor-pointer"
              >
                <Instagram className="w-4 h-4 text-gold-600" />
                <span>{adminState.settings.instagramHandle}</span>
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 grid grid-cols-2 gap-6 border-t lg:border-t-0 lg:border-s border-earth-900/10 pt-6 lg:pt-0 lg:ps-10">
            <div>
              <p className="font-display text-4xl font-semibold text-earth-900 tabular-nums">9</p>
              <p className="mt-1 text-xs text-earth-800/65">{UI.map.allLocations[lang]}</p>
            </div>
            <div>
              <p className="font-display text-4xl font-semibold text-earth-900 tabular-nums">5</p>
              <p className="mt-1 text-xs text-earth-800/65">RU · EN · ES · FR · PT · KO · JA · ZH</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
