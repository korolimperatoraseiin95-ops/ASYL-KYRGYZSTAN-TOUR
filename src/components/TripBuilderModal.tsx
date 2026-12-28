import {useEffect, useMemo, useState} from 'react';
import {ArrowRight, MessageCircle, X} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {DESTINATIONS} from '../data/destinations';
import {InstagramContactLink} from './InstagramContactLink';
import {UI} from '../data/translations';
import type {DestinationId, SeasonId, TourCategory, TripBuilderCriteria} from '../types';

export function TripBuilderModal() {
  const {lang, isBuilderOpen, setIsBuilderOpen, tours, navigate, buildWhatsAppUrl, hasPhoneContact} = useApp();

  const [criteria, setCriteria] = useState<TripBuilderCriteria>({
    destinationId: 'any',
    durationRange: '3-5',
    travelers: 2,
    category: 'any',
    season: 'summer',
  });
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    if (!isBuilderOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsBuilderOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isBuilderOpen, setIsBuilderOpen]);

  const matches = useMemo(() => {
    if (!hasSearched) return [];
    return tours.filter((tour) => {
      if (criteria.destinationId !== 'any' && tour.destinationId !== criteria.destinationId) {
        return false;
      }
      if (criteria.category !== 'any' && tour.category !== criteria.category) {
        return false;
      }
      if (criteria.season !== 'any' && !tour.seasons.includes(criteria.season)) {
        return false;
      }
      const d = tour.durationDays;
      if (criteria.durationRange === '1-2' && d > 2) return false;
      if (criteria.durationRange === '3-5' && (d < 3 || d > 5)) return false;
      if (criteria.durationRange === '6-9' && (d < 6 || d > 9)) return false;
      if (criteria.durationRange === '10+' && d < 10) return false;
      return true;
    });
  }, [hasSearched, tours, criteria]);

  if (!isBuilderOpen) return null;

  const destinationLabel =
    criteria.destinationId === 'any'
      ? UI.builder.any[lang]
      : DESTINATIONS.find((d) => d.id === criteria.destinationId)?.name[lang] || criteria.destinationId;
  const categoryLabel =
    criteria.category === 'any'
      ? UI.builder.any[lang]
      : UI.tours.categories[criteria.category][lang];
  const seasonLabel =
    criteria.season === 'any' ? UI.builder.any[lang] : UI.tours.seasons[criteria.season][lang];

  const whatsappUrl = buildWhatsAppUrl(
    [
      'ASYL TOUR — Custom Trip Request',
      `${UI.builder.destination[lang]}: ${destinationLabel}`,
      `${UI.builder.days[lang]}: ${UI.tours.durations[criteria.durationRange][lang]}`,
      `${UI.builder.travelers[lang]}: ${criteria.travelers}`,
      `${UI.builder.type[lang]}: ${categoryLabel}`,
      `${UI.builder.season[lang]}: ${seasonLabel}`,
    ].join('\n'),
  );

  const categoryOptions: TourCategory[] = [
    'adventure',
    'mountain',
    'lakes',
    'ethno',
    'family',
    'cultural',
    'private',
  ];
  const seasonOptions: SeasonId[] = ['spring', 'summer', 'autumn', 'winter'];

  return (
    <div
      className="fixed inset-0 z-50 bg-earth-950/65 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={() => setIsBuilderOpen(false)}
    >
      <div
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-lg bg-white text-earth-900 shadow-2xl border border-earth-900/12 asyl-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-earth-900/10 flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-semibold text-earth-900 leading-tight">
              {UI.builder.title[lang]}
            </h2>
            <p className="mt-1 text-sm text-earth-800/70">{UI.builder.subtitle[lang]}</p>
          </div>
          <button
            onClick={() => setIsBuilderOpen(false)}
            className="p-1.5 rounded-md text-earth-800/60 hover:text-earth-900 hover:bg-felt-wool cursor-pointer"
            aria-label={UI.nav.close[lang]}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="text-xs font-medium text-earth-800/75">
              <span>{UI.builder.destination[lang]}</span>
              <select
                value={criteria.destinationId}
                onChange={(e) => {
                  setCriteria((c) => ({...c, destinationId: e.target.value as DestinationId | 'any'}));
                  setHasSearched(false);
                }}
                className="mt-1.5 w-full h-10 px-3 rounded-md border border-earth-900/15 bg-white text-sm text-earth-900"
              >
                <option value="any">{UI.builder.any[lang]}</option>
                {DESTINATIONS.map((dest) => (
                  <option key={dest.id} value={dest.id}>
                    {dest.name[lang]}
                  </option>
                ))}
              </select>
            </label>

            <label className="text-xs font-medium text-earth-800/75">
              <span>{UI.builder.days[lang]}</span>
              <select
                value={criteria.durationRange}
                onChange={(e) => {
                  setCriteria((c) => ({
                    ...c,
                    durationRange: e.target.value as TripBuilderCriteria['durationRange'],
                  }));
                  setHasSearched(false);
                }}
                className="mt-1.5 w-full h-10 px-3 rounded-md border border-earth-900/15 bg-white text-sm text-earth-900"
              >
                <option value="1-2">{UI.tours.durations['1-2'][lang]}</option>
                <option value="3-5">{UI.tours.durations['3-5'][lang]}</option>
                <option value="6-9">{UI.tours.durations['6-9'][lang]}</option>
                <option value="10+">{UI.tours.durations['10+'][lang]}</option>
              </select>
            </label>

            <label className="text-xs font-medium text-earth-800/75">
              <span>{UI.builder.travelers[lang]}</span>
              <input
                type="number"
                min={1}
                max={30}
                value={criteria.travelers}
                onChange={(e) =>
                  setCriteria((c) => ({...c, travelers: Math.max(1, Number(e.target.value) || 1)}))
                }
                className="mt-1.5 w-full h-10 px-3 rounded-md border border-earth-900/15 bg-white text-sm text-earth-900 tabular-nums"
              />
            </label>

            <label className="text-xs font-medium text-earth-800/75">
              <span>{UI.builder.season[lang]}</span>
              <select
                value={criteria.season}
                onChange={(e) => {
                  setCriteria((c) => ({...c, season: e.target.value as SeasonId | 'any'}));
                  setHasSearched(false);
                }}
                className="mt-1.5 w-full h-10 px-3 rounded-md border border-earth-900/15 bg-white text-sm text-earth-900"
              >
                <option value="any">{UI.builder.any[lang]}</option>
                {seasonOptions.map((s) => (
                  <option key={s} value={s}>
                    {UI.tours.seasons[s][lang]}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="block text-xs font-medium text-earth-800/75">
            <span>{UI.builder.type[lang]}</span>
            <select
              value={criteria.category}
              onChange={(e) => {
                setCriteria((c) => ({...c, category: e.target.value as TourCategory | 'any'}));
                setHasSearched(false);
              }}
              className="mt-1.5 w-full h-10 px-3 rounded-md border border-earth-900/15 bg-white text-sm text-earth-900"
            >
              <option value="any">{UI.builder.any[lang]}</option>
              {categoryOptions.map((cat) => (
                <option key={cat} value={cat}>
                  {UI.tours.categories[cat][lang]}
                </option>
              ))}
            </select>
          </label>

          <button
            onClick={() => setHasSearched(true)}
            className="w-full py-2.5 px-5 rounded-md bg-ethno-crimson text-white text-sm font-semibold hover:bg-ethno-wine transition-colors cursor-pointer"
          >
            {UI.builder.matchBtn[lang]}
          </button>

          {hasSearched && (
            <div className="pt-5 border-t border-earth-900/10 space-y-3">
              <p className="text-xs font-semibold text-earth-800/65">
                {UI.builder.matchesFound[lang]} ({matches.length})
              </p>

              {matches.length === 0 ? (
                <p className="text-sm text-earth-800/75 bg-felt-wool p-4 rounded-md border border-earth-900/8">
                  {UI.builder.noExact[lang]}
                </p>
              ) : (
                <div className="space-y-2">
                  {matches.map((tour) => (
                    <button
                      key={tour.id}
                      onClick={() => {
                        setIsBuilderOpen(false);
                        navigate('tour-detail', {tourSlug: tour.slug});
                      }}
                      className="w-full p-3 rounded-md border border-earth-900/10 hover:border-earth-900/25 bg-felt-wool text-start flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <div>
                        <p className="text-sm font-semibold text-earth-900">{tour.title[lang]}</p>
                        <p className="text-xs text-earth-800/65 tabular-nums">
                          {tour.durationDays} {UI.tours.days[lang]} · {UI.tours.categories[tour.category][lang]}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-earth-800/60 shrink-0 rtl:rotate-180" />
                    </button>
                  ))}
                </div>
              )}

              {hasPhoneContact ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-md bg-gold-500 text-earth-950 text-sm font-semibold hover:bg-gold-400 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{UI.builder.sendWhatsapp[lang]}</span>
                </a>
              ) : (
                <InstagramContactLink />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
