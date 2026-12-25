import {useMemo, useState} from 'react';
import {Instagram, Play, Settings, Star} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {MEDIA} from '../data/assets';
import {LANGUAGES, UI} from '../data/translations';
import {AsylLogo} from '../components/AsylLogo';
import {SafeImage} from '../components/SafeImage';
import {
  EthnoCardCorners,
  KyrgyzDivider,
  ShyrdakMedallion,
  TumarStrip,
} from '../components/KyrgyzOrnament';
import type {Language} from '../types';

export function AboutPage() {
  const {lang, adminState, setIsInstagramOpen, setIsAdminOpen, navigate} = useApp();
  const [reviewLangFilter, setReviewLangFilter] = useState<Language | 'all'>('all');

  const filteredReviews = useMemo(() => {
    if (reviewLangFilter === 'all') return adminState.reviews;
    return adminState.reviews.filter((r) => r.language === reviewLangFilter);
  }, [adminState.reviews, reviewLangFilter]);

  const stats = [
    {value: '10+', label: UI.about.yearsLabel[lang], note: UI.about.yearsNote[lang]},
    {value: '10 000+', label: UI.about.clientsLabel[lang], note: UI.about.clientsNote[lang]},
  ];

  return (
    <div className="pt-24 pb-20 ethno-felt-light min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Brand Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch pb-14 border-b border-gold-500/25">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex items-center gap-2.5 text-ethno-crimson mb-3">
              <AsylLogo className="w-16 h-16 shrink-0" />
              <span className="text-xs font-semibold tracking-wider">ASYL TOUR / АСЫЛ ТУР</span>
            </div>
            <h1 className="ethno-title font-display text-4xl sm:text-5xl font-semibold text-earth-900 leading-tight">
              {UI.about.title[lang]}
            </h1>
            <p className="mt-4 text-base text-earth-800/80 leading-relaxed max-w-xl">
              {UI.home.aboutDesc[lang]}
            </p>

            <dl className="mt-8 grid grid-cols-2 gap-6 pt-6 border-t border-earth-900/10">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col">
                  <dt className="order-2 mt-1 text-base font-semibold text-earth-900">{stat.label}</dt>
                  <dd className="order-1 font-display text-4xl sm:text-5xl text-ethno-crimson whitespace-nowrap">
                    {stat.value}
                  </dd>
                  <dd className="order-3 mt-1 text-sm text-earth-800/75 leading-snug">{stat.note}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative lg:col-span-6 overflow-hidden rounded-lg min-h-[320px] border border-gold-500/30 p-2 bg-white">
            <div className="w-full h-full overflow-hidden rounded">
              <SafeImage
                src={MEDIA.horses}
                alt="ASYL TOUR"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
            <EthnoCardCorners />
          </div>
        </div>

        {/* Company Story + Mission */}
        <section className="py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center border-b border-gold-500/25">
          <div className="lg:col-span-7 space-y-5 text-base text-earth-800/85 leading-relaxed">
            {UI.about.story.map((paragraph) => (
              <p key={paragraph.ru}>{paragraph[lang]}</p>
            ))}
          </div>
          <div className="lg:col-span-5 rounded-lg overflow-hidden bg-ethno-crimson text-white text-center">
            <TumarStrip />
            <div className="px-7 py-10">
              <ShyrdakMedallion className="w-16 h-16 mx-auto text-gold-400" />
              <h2 className="mt-5 font-display text-3xl text-gold-100">
                {UI.about.missionTitle[lang]}
              </h2>
              <p className="mt-3 text-base text-white/90 leading-relaxed">
                {UI.about.missionText[lang]}
              </p>
            </div>
          </div>
          <p className="lg:col-span-12 font-display text-2xl sm:text-3xl text-earth-900 text-center text-balance">
            {UI.about.slogan[lang]}
          </p>
        </section>

        {/* Travel Stories (Reviews — clearly labeled demo examples with real dynamic count) */}
        <section className="py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-earth-900">
                {UI.about.reviewsTitle[lang]}
              </h2>
              <p className="mt-2 text-xs text-earth-800/65 max-w-xl leading-relaxed">
                {UI.about.reviewsDemoNotice[lang]}
              </p>
            </div>
            <div className="text-sm text-earth-800/75 tabular-nums whitespace-nowrap">
              {UI.about.publishedCount[lang]}:{' '}
              <strong className="text-earth-900">{adminState.reviews.length}</strong>
            </div>
          </div>

          {/* Language Filter for Reviews */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            <button
              onClick={() => setReviewLangFilter('all')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                reviewLangFilter === 'all'
                  ? 'bg-earth-900 text-white'
                  : 'bg-felt-wool text-earth-800 hover:bg-felt-warm'
              }`}
            >
              {UI.about.allLanguages[lang]}
            </button>
            {LANGUAGES.map((lOpt) => (
              <button
                key={lOpt.code}
                onClick={() => setReviewLangFilter(lOpt.code)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold cursor-pointer transition-colors ${
                  reviewLangFilter === lOpt.code
                    ? 'bg-earth-900 text-white'
                    : 'bg-felt-wool text-earth-800 hover:bg-felt-warm'
                }`}
              >
                {lOpt.short}
              </button>
            ))}
          </div>

          {filteredReviews.length === 0 ? (
            <p className="py-10 text-center text-sm text-earth-800/60 border border-earth-900/10 rounded-lg bg-felt-wool">
              {UI.tours.noMatches[lang]}
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredReviews.map((review) => (
                <article
                  key={review.id}
                  className="relative p-6 rounded-lg border border-gold-500/25 bg-white flex flex-col justify-between gap-5"
                >
                  <EthnoCardCorners />
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-0.5 text-gold-500" aria-label={`${review.rating} / 5`}>
                        {Array.from({length: 5}).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${i < review.rating ? 'fill-current' : 'opacity-25'}`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-earth-800/55">
                        {review.isDemo ? UI.about.demoBadge[lang] : 'Verified'} · {review.language.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-sm sm:text-base text-earth-800/85 leading-relaxed">
                      “{review.text[lang]}”
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-4 border-t border-earth-900/8">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-earth-900 text-gold-400 flex items-center justify-center text-xs font-semibold shrink-0">
                        {review.initials}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-earth-900">{review.name}</p>
                        <p className="text-xs text-earth-800/60">{review.country[lang]}</p>
                      </div>
                    </div>
                    {review.tourSlug && (
                      <button
                        onClick={() => navigate('tour-detail', {tourSlug: review.tourSlug})}
                        className="text-xs font-medium text-ethno-indigo hover:text-earth-900 transition-colors cursor-pointer"
                      >
                        {UI.tours.details[lang]} →
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <KyrgyzDivider className="my-4" />

        {/* Compact Instagram Videos + Owner Admin Access */}
        <section className="py-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-7 rounded-lg bg-felt-wool border border-earth-900/10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-gold-600 mb-2">
                {UI.home.instagramLabel[lang]}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-earth-900">
                {UI.home.watchVideos[lang]}
              </h3>
              <p className="mt-2 text-sm text-earth-800/75 leading-relaxed">
                {UI.instagram.demoNotice[lang]}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                onClick={() => setIsInstagramOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-ethno-crimson text-white text-sm font-semibold hover:bg-ethno-wine transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4 text-gold-400" />
                <span>{UI.home.watchVideos[lang]}</span>
              </button>
              <a
                href={adminState.settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-earth-800 hover:text-earth-900"
              >
                <Instagram className="w-4 h-4" />
                <span>{adminState.settings.instagramHandle}</span>
              </a>
            </div>
          </div>

          <div className="p-7 rounded-lg bg-white border border-earth-900/10 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-earth-800/55 mb-2">ASYL TOUR CMS</p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-earth-900">
                {UI.about.adminTitle[lang]}
              </h3>
              <p className="mt-2 text-sm text-earth-800/75 leading-relaxed">
                {UI.about.adminDesc[lang]}
              </p>
            </div>
            <div className="mt-6">
              <button
                onClick={() => setIsAdminOpen(true)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-earth-900/20 text-earth-900 text-sm font-semibold hover:bg-felt-wool transition-colors cursor-pointer"
              >
                <Settings className="w-4 h-4 text-gold-600" />
                <span>{UI.footer.adminAccess[lang]}</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
