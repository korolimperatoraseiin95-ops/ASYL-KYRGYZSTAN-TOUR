import {useEffect} from 'react';
import {ExternalLink, Instagram, Play, X} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {UI} from '../data/translations';
import {SafeImage} from './SafeImage';

export function InstagramModal() {
  const {lang, isInstagramOpen, setIsInstagramOpen, adminState} = useApp();

  useEffect(() => {
    if (!isInstagramOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsInstagramOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isInstagramOpen, setIsInstagramOpen]);

  if (!isInstagramOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-earth-950/70 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={() => setIsInstagramOpen(false)}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-lg bg-white text-earth-900 shadow-2xl border border-earth-900/12 asyl-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-earth-900/10 flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-earth-900">
              {UI.instagram.modalTitle[lang]}
            </h2>
            <p className="mt-1 text-xs text-earth-800/65">{UI.instagram.demoNotice[lang]}</p>
          </div>
          <button
            onClick={() => setIsInstagramOpen(false)}
            className="p-1.5 rounded-md text-earth-800/60 hover:text-earth-900 hover:bg-felt-wool cursor-pointer"
            aria-label={UI.nav.close[lang]}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {adminState.instagramVideos.map((video) => (
              <a
                key={video.id}
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-[3/4] overflow-hidden rounded-lg bg-earth-950 text-white"
              >
                <SafeImage
                  src={video.thumbnail}
                  alt={video.title[lang]}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-earth-950/90 via-earth-950/25 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-11 h-11 rounded-full bg-white/90 text-earth-900 flex items-center justify-center shadow-lg transition-transform group-hover:scale-110">
                    <Play className="w-4 h-4 fill-current ms-0.5" />
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-sm font-semibold leading-snug">{video.title[lang]}</p>
                  <p className="text-xs text-white/75 mt-1 line-clamp-2">{video.caption[lang]}</p>
                  {video.isDemo && (
                    <span className="inline-block mt-2 text-[11px] text-gold-400">
                      {UI.about.demoBadge[lang]}
                    </span>
                  )}
                </div>
              </a>
            ))}
          </div>

          <div className="mt-6 flex justify-center">
            <a
              href={adminState.settings.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-ethno-crimson text-white text-sm font-semibold hover:bg-ethno-wine transition-colors"
            >
              <Instagram className="w-4 h-4 text-gold-400" />
              <span>{UI.instagram.openProfile[lang]}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
