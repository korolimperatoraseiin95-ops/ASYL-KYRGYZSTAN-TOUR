import {useEffect, useMemo, useState} from 'react';
import {ChevronLeft, ChevronRight, Pause, Play, X} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {UI} from '../data/translations';
import {PlaceVideos} from '../components/PlaceVideos';
import {SafeImage} from '../components/SafeImage';
import type {GalleryPhoto} from '../types';

type GalleryFilter = 'all' | GalleryPhoto['category'];

export function GalleryPage() {
  const {lang, adminState} = useApp();
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const photos = useMemo(() => {
    if (filter === 'all') return adminState.gallery;
    return adminState.gallery.filter((p) => p.category === filter);
  }, [adminState.gallery, filter]);

  useEffect(() => {
    if (lightboxIndex === null || !isPlaying || photos.length === 0) return;
    const timer = window.setInterval(() => {
      setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
    }, 3200);
    return () => window.clearInterval(timer);
  }, [lightboxIndex, isPlaying, photos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
        setIsPlaying(false);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + photos.length) % photos.length));
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [lightboxIndex, photos.length]);

  const categories: GalleryFilter[] = ['all', 'mountains', 'lakes', 'yurts', 'horses', 'culture', 'routes'];
  const activePhoto = lightboxIndex !== null ? photos[lightboxIndex] : null;

  return (
    <div className="pt-24 pb-20 ethno-felt-light min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-earth-900/10">
          <div>
            <h1 className="ethno-title font-display text-4xl sm:text-5xl font-semibold text-earth-900">
              {UI.gallery.title[lang]}
            </h1>
            <p className="mt-2.5 text-base text-earth-800/75 max-w-xl">
              {UI.gallery.subtitle[lang]}
            </p>
          </div>
          {photos.length > 0 && (
            <button
              onClick={() => {
                setLightboxIndex(0);
                setIsPlaying(true);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-ethno-crimson text-white text-sm font-semibold hover:bg-ethno-wine transition-colors cursor-pointer self-start md:self-auto whitespace-nowrap"
            >
              <Play className="w-4 h-4 text-gold-400" />
              <span>{UI.gallery.slideshow[lang]}</span>
            </button>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div className="py-6 flex flex-wrap items-center gap-2">
          {categories.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setFilter(cat);
                  setLightboxIndex(null);
                  setIsPlaying(false);
                }}
                className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-earth-900 text-white'
                    : 'bg-felt-wool text-earth-800 hover:bg-felt-warm'
                }`}
              >
                {UI.gallery.categories[cat][lang]}
              </button>
            );
          })}
        </div>

        {/* Adaptive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              onClick={() => {
                setLightboxIndex(index);
                setIsPlaying(false);
              }}
              className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-felt-wool text-start cursor-pointer"
            >
              <SafeImage
                src={photo.src}
                alt={photo.title[lang]}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-earth-950/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                aria-hidden="true"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-sm font-semibold">{photo.title[lang]}</p>
                <p className="text-xs text-white/75">{photo.location[lang]}</p>
              </div>
            </button>
          ))}
        </div>

        <PlaceVideos />
      </div>

      {/* Lightbox & Slideshow */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-earth-950/95 flex flex-col justify-between p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          onClick={() => {
            setLightboxIndex(null);
            setIsPlaying(false);
          }}
        >
          <div
            className="flex items-center justify-between text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-sm tabular-nums text-white/75">
              {lightboxIndex + 1} / {photos.length}
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-white/25 text-xs font-medium hover:bg-white/10 cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? UI.gallery.pause[lang] : UI.gallery.slideshow[lang]}</span>
              </button>
              <button
                onClick={() => {
                  setLightboxIndex(null);
                  setIsPlaying(false);
                }}
                className="p-2 rounded-md hover:bg-white/10 cursor-pointer"
                aria-label={UI.nav.close[lang]}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            className="flex-1 flex items-center justify-center relative my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightboxIndex((lightboxIndex - 1 + photos.length) % photos.length)}
              className="absolute start-0 sm:start-2 z-10 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
            </button>

            <SafeImage
              src={activePhoto.src}
              alt={activePhoto.title[lang]}
              loading="eager"
              className="max-h-[72vh] max-w-full object-contain rounded-md"
            />

            <button
              onClick={() => setLightboxIndex((lightboxIndex + 1) % photos.length)}
              className="absolute end-0 sm:end-2 z-10 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5 rtl:rotate-180" />
            </button>
          </div>

          <div
            className="text-center text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-display text-2xl font-semibold">{activePhoto.title[lang]}</p>
            <p className="text-xs text-white/70 mt-1">{activePhoto.location[lang]}</p>
          </div>
        </div>
      )}
    </div>
  );
}
