import {useMemo, useState} from 'react';
import {ArrowRight, Compass, RotateCcw} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {DESTINATIONS} from '../data/destinations';
import {UI} from '../data/translations';
import {TumarStrip} from '../components/KyrgyzOrnament';
import {SafeImage} from '../components/SafeImage';
import type {RegionId, SeasonId, TourCategory} from '../types';

type DurationFilter = 'all' | '1-2' | '3-5' | '6-9' | '10+';

export function ToursPage() {
  const {
    lang,
    tours,
    navigate,
    tourDestinationFilter,
    setTourDestinationFilter,
    setIsBuilderOpen,
  } = useApp();

  const [regionFilter, setRegionFilter] = useState<RegionId | 'all'>('all');
  const [durationFilter, setDurationFilter] = useState<DurationFilter>('all');
  const [seasonFilter, setSeasonFilter] = useState<SeasonId | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<TourCategory | 'all'>('all');

  const filteredTours = useMemo(() => {
    return tours.filter((tour) => {
      if (tourDestinationFilter !== 'all' && tour.destinationId !== tourDestinationFilter) {
        return false;
      }
      if (regionFilter !== 'all' && tour.region !== regionFilter) return false;
      if (seasonFilter !== 'all' && !tour.seasons.includes(seasonFilter)) return false;
      if (categoryFilter !== 'all' && tour.category !== categoryFilter) return false;
      if (durationFilter !== 'all') {
        const d = tour.durationDays;
        if (durationFilter === '1-2' && (d < 1 || d > 2)) return false;
        if (durationFilter === '3-5' && (d < 3 || d > 5)) return false;
        if (durationFilter === '6-9' && (d < 6 || d > 9)) return false;
        if (durationFilter === '10+' && d < 10) return false;
      }
      return true;
    });
  }, [tours, tourDestinationFilter, regionFilter, durationFilter, seasonFilter, categoryFilter]);

  const hasActiveFilters =
    tourDestinationFilter !== 'all' ||
    regionFilter !== 'all' ||
    durationFilter !== 'all' ||
    seasonFilter !== 'all' ||
    categoryFilter !== 'all';

  const resetAll = () => {
    setTourDestinationFilter('all');
    setRegionFilter('all');
    setDurationFilter('all');
    setSeasonFilter('all');
    setCategoryFilter('all');
  };

  const regionOptions: RegionId[] = ['chui', 'issyk-kul', 'naryn', 'jalal-abad'];
  const seasonOptions: SeasonId[] = ['spring', 'summer', 'autumn', 'winter'];
  const categoryOptions: TourCategory[] = [
    'adventure',
    'mountain',
    'lakes',
    'ethno',
    'family',
    'cultural',
    'private',
  ];

  return (
    <div className="pt-24 pb-20 ethno-felt-light min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Page Header + SINGLE compact hidden Trip Builder button */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-earth-900/10">
          <div>
            <h1 className="ethno-title font-display text-4xl sm:text-5xl font-semibold text-earth-900">
              {UI.tours.pageTitle[lang]}
            </h1>
            <p className="mt-2.5 text-base text-earth-800/75 max-w-2xl">
              {UI.tours.pageSubtitle[lang]}
            </p>
          </div>
          <button
            onClick={() => setIsBuilderOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-ethno-crimson text-white text-sm font-semibold hover:bg-ethno-wine transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <Compass className="w-4 h-4 text-gold-400" />
            <span>{UI.tours.buildTrip[lang]}</span>
          </button>
        </div>

        {/* Clean Filters Row */}
        <div className="py-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 border-b border-earth-900/8">
          <label className="flex flex-col gap-1.5 text-xs font-medium text-earth-800/70">
            <span>{UI.builder.destination[lang]}</span>
            <select
              value={tourDestinationFilter}
              onChange={(e) => setTourDestinationFilter(e.target.value as typeof tourDestinationFilter)}
              className="h-10 px-3 rounded-md border border-earth-900/15 bg-white text-sm text-earth-900 focus:border-ethno-indigo focus:outline-none"
            >
              <option value="all">{UI.tours.all[lang]}</option>
              {DESTINATIONS.map((dest) => (
                <option key={dest.id} value={dest.id}>
                  {dest.name[lang]}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-medium text-earth-800/70">
            <span>{UI.tours.filterRegion[lang]}</span>
            <select
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value as RegionId | 'all')}
              className="h-10 px-3 rounded-md border border-earth-900/15 bg-white text-sm text-earth-900 focus:border-ethno-indigo focus:outline-none"
            >
              <option value="all">{UI.tours.all[lang]}</option>
              {regionOptions.map((r) => (
                <option key={r} value={r}>
                  {UI.tours.regions[r][lang]}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-medium text-earth-800/70">
            <span>{UI.tours.filterDuration[lang]}</span>
            <select
              value={durationFilter}
              onChange={(e) => setDurationFilter(e.target.value as DurationFilter)}
              className="h-10 px-3 rounded-md border border-earth-900/15 bg-white text-sm text-earth-900 focus:border-ethno-indigo focus:outline-none"
            >
              <option value="all">{UI.tours.all[lang]}</option>
              <option value="1-2">{UI.tours.durations['1-2'][lang]}</option>
              <option value="3-5">{UI.tours.durations['3-5'][lang]}</option>
              <option value="6-9">{UI.tours.durations['6-9'][lang]}</option>
              <option value="10+">{UI.tours.durations['10+'][lang]}</option>
            </select>
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-medium text-earth-800/70">
            <span>{UI.tours.filterSeason[lang]}</span>
            <select
              value={seasonFilter}
              onChange={(e) => setSeasonFilter(e.target.value as SeasonId | 'all')}
              className="h-10 px-3 rounded-md border border-earth-900/15 bg-white text-sm text-earth-900 focus:border-ethno-indigo focus:outline-none"
            >
              <option value="all">{UI.tours.all[lang]}</option>
              {seasonOptions.map((s) => (
                <option key={s} value={s}>
                  {UI.tours.seasons[s][lang]}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5 text-xs font-medium text-earth-800/70">
            <span>{UI.tours.filterCategory[lang]}</span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as TourCategory | 'all')}
              className="h-10 px-3 rounded-md border border-earth-900/15 bg-white text-sm text-earth-900 focus:border-ethno-indigo focus:outline-none"
            >
              <option value="all">{UI.tours.all[lang]}</option>
              {categoryOptions.map((c) => (
                <option key={c} value={c}>
                  {UI.tours.categories[c][lang]}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="py-4 flex items-center justify-between gap-4 text-xs text-earth-800/65">
          <p className="tabular-nums">
            {filteredTours.length} / {tours.length}
          </p>
          {hasActiveFilters && (
            <button
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 font-medium text-earth-900 hover:text-ethno-indigo transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{UI.tours.resetFilters[lang]}</span>
            </button>
          )}
        </div>

        {/* Catalog Grid */}
        {filteredTours.length === 0 ? (
          <div className="my-12 py-16 px-6 text-center rounded-lg border border-earth-900/10 bg-felt-wool">
            <p className="text-base text-earth-800/80 max-w-md mx-auto">
              {UI.tours.noMatches[lang]}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                onClick={resetAll}
                className="px-5 py-2.5 rounded-md border border-earth-900/20 text-sm font-medium text-earth-900 hover:bg-white cursor-pointer"
              >
                {UI.tours.resetFilters[lang]}
              </button>
              <button
                onClick={() => setIsBuilderOpen(true)}
                className="px-5 py-2.5 rounded-md bg-ethno-crimson text-white text-sm font-semibold hover:bg-ethno-wine cursor-pointer"
              >
                {UI.tours.buildTrip[lang]}
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 pt-2">
            {filteredTours.map((tour) => (
              <article
                key={tour.id}
                className="group flex flex-col border border-earth-900/10 rounded-lg overflow-hidden bg-white hover:border-earth-900/25 transition-colors"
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
                  <h2 className="font-display text-2xl font-semibold text-earth-900 leading-snug">
                    {tour.title[lang]}
                  </h2>
                  <p className="mt-2 text-sm text-earth-800/75 leading-relaxed line-clamp-3 flex-1">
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
        )}

        <p className="mt-10 text-xs text-earth-800/55">{UI.tours.adminNote[lang]}</p>
      </div>
    </div>
  );
}
