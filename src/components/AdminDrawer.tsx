import {useState} from 'react';
import {RotateCcw, Trash2, X} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {l, UI} from '../data/translations';
import {MEDIA} from '../data/assets';
import type {Language} from '../types';

type Tab = 'contact' | 'tours' | 'reviews' | 'media';

export function AdminDrawer() {
  const {lang, isAdminOpen, setIsAdminOpen, adminState, updateAdminState, resetAdminState, tours} =
    useApp();

  const [tab, setTab] = useState<Tab>('contact');

  // Review form state
  const [revName, setRevName] = useState('');
  const [revCountry, setRevCountry] = useState('');
  const [revLang, setRevLang] = useState<Language>('en');
  const [revText, setRevText] = useState('');
  const [revRating, setRevRating] = useState(5);

  // Instagram video form state
  const [vidTitle, setVidTitle] = useState('');
  const [vidUrl, setVidUrl] = useState('');

  // Gallery form state
  const [photoTitle, setPhotoTitle] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');

  if (!isAdminOpen) return null;

  const handleAddReview = () => {
    if (!revName.trim() || !revText.trim()) return;
    const initials = revName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase() || '')
      .join('');
    updateAdminState((prev) => ({
      ...prev,
      reviews: [
        {
          id: `rev-${Date.now()}`,
          name: revName.trim(),
          country: l(revCountry || '—', revCountry || '—', revCountry || '—', revCountry || '—', revCountry || '—', revCountry || '—'),
          language: revLang,
          rating: revRating,
          text: l(revText.trim(), revText.trim(), revText.trim(), revText.trim(), revText.trim(), revText.trim()),
          initials: initials || 'AT',
          isDemo: false,
        },
        ...prev.reviews,
      ],
    }));
    setRevName('');
    setRevCountry('');
    setRevText('');
  };

  const handleAddVideo = () => {
    if (!vidTitle.trim() || !vidUrl.trim()) return;
    updateAdminState((prev) => ({
      ...prev,
      instagramVideos: [
        {
          id: `ig-${Date.now()}`,
          title: l(vidTitle.trim(), vidTitle.trim(), vidTitle.trim(), vidTitle.trim(), vidTitle.trim(), vidTitle.trim()),
          caption: l('Видео ASYL TOUR', 'ASYL TOUR video', 'Video ASYL TOUR', 'Vidéo ASYL TOUR', 'Vídeo ASYL TOUR', 'ASYL TOUR ویڈیو'),
          url: vidUrl.trim(),
          thumbnail: MEDIA.heroMountains,
          isDemo: false,
        },
        ...prev.instagramVideos,
      ],
    }));
    setVidTitle('');
    setVidUrl('');
  };

  const handleAddPhoto = () => {
    if (!photoTitle.trim() || !photoUrl.trim()) return;
    updateAdminState((prev) => ({
      ...prev,
      gallery: [
        {
          id: `g-${Date.now()}`,
          title: l(photoTitle.trim(), photoTitle.trim(), photoTitle.trim(), photoTitle.trim(), photoTitle.trim(), photoTitle.trim()),
          category: 'routes',
          location: l('Кыргызстан', 'Kyrgyzstan', 'Kirguistán', 'Kirghizistan', 'Quirguistão', 'کرغزستان'),
          src: photoUrl.trim(),
        },
        ...prev.gallery,
      ],
    }));
    setPhotoTitle('');
    setPhotoUrl('');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-earth-950/60 backdrop-blur-xs flex justify-end"
      role="dialog"
      aria-modal="true"
      onClick={() => setIsAdminOpen(false)}
    >
      <div
        className="w-full max-w-lg bg-white text-earth-900 h-full overflow-y-auto shadow-2xl flex flex-col asyl-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 border-b border-earth-900/10 flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-earth-900">
              {UI.about.adminTitle[lang]}
            </h2>
            <p className="text-xs text-earth-800/65 mt-1 leading-relaxed">
              {UI.about.adminDesc[lang]}
            </p>
          </div>
          <button
            onClick={() => setIsAdminOpen(false)}
            className="p-1.5 rounded-md hover:bg-felt-wool cursor-pointer"
            aria-label={UI.nav.close[lang]}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-5 py-3 border-b border-earth-900/10 flex items-center gap-2 overflow-x-auto">
          {(
            [
              {id: 'contact', label: UI.nav.contacts[lang]},
              {id: 'tours', label: UI.nav.tours[lang]},
              {id: 'reviews', label: UI.about.reviewsTitle[lang]},
              {id: 'media', label: 'Instagram & Photo'},
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap cursor-pointer ${
                tab === t.id ? 'bg-earth-900 text-white' : 'bg-felt-wool text-earth-800'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="p-5 flex-1 space-y-5">
          {tab === 'contact' && (
            <div className="space-y-4">
              <label className="block text-xs font-medium text-earth-800/75">
                <span>{UI.contacts.phoneLabel[lang]}</span>
                <input
                  type="text"
                  value={adminState.settings.phone}
                  onChange={(e) =>
                    updateAdminState((prev) => ({
                      ...prev,
                      settings: {...prev.settings, phone: e.target.value},
                    }))
                  }
                  dir="ltr"
                  className="mt-1.5 w-full h-10 px-3 rounded-md border border-earth-900/15 text-sm"
                />
              </label>
              <label className="block text-xs font-medium text-earth-800/75">
                <span>WhatsApp (digits only, e.g. 996555000000)</span>
                <input
                  type="text"
                  value={adminState.settings.whatsappNumber}
                  onChange={(e) =>
                    updateAdminState((prev) => ({
                      ...prev,
                      settings: {...prev.settings, whatsappNumber: e.target.value},
                    }))
                  }
                  dir="ltr"
                  className="mt-1.5 w-full h-10 px-3 rounded-md border border-earth-900/15 text-sm tabular-nums"
                />
              </label>
              <label className="block text-xs font-medium text-earth-800/75">
                <span>Instagram Handle</span>
                <input
                  type="text"
                  value={adminState.settings.instagramHandle}
                  onChange={(e) =>
                    updateAdminState((prev) => ({
                      ...prev,
                      settings: {...prev.settings, instagramHandle: e.target.value},
                    }))
                  }
                  dir="ltr"
                  className="mt-1.5 w-full h-10 px-3 rounded-md border border-earth-900/15 text-sm"
                />
              </label>
            </div>
          )}

          {tab === 'tours' && (
            <div className="space-y-4">
              {tours.map((tour) => {
                const ov = adminState.tourOverrides[tour.slug] || {};
                return (
                  <div
                    key={tour.id}
                    className="p-4 rounded-md border border-earth-900/10 bg-felt-wool space-y-2.5"
                  >
                    <p className="text-sm font-semibold text-earth-900">{tour.title[lang]}</p>
                    <input
                      type="text"
                      placeholder={UI.tours.priceOnRequest[lang]}
                      value={ov.priceNote ?? tour.priceNote}
                      onChange={(e) =>
                        updateAdminState((prev) => ({
                          ...prev,
                          tourOverrides: {
                            ...prev.tourOverrides,
                            [tour.slug]: {...prev.tourOverrides[tour.slug], priceNote: e.target.value},
                          },
                        }))
                      }
                      className="w-full h-9 px-3 rounded-md border border-earth-900/15 bg-white text-xs"
                    />
                    <input
                      type="text"
                      placeholder={UI.tours.scheduleOnRequest[lang]}
                      value={ov.scheduleNote ?? tour.scheduleNote}
                      onChange={(e) =>
                        updateAdminState((prev) => ({
                          ...prev,
                          tourOverrides: {
                            ...prev.tourOverrides,
                            [tour.slug]: {
                              ...prev.tourOverrides[tour.slug],
                              scheduleNote: e.target.value,
                            },
                          },
                        }))
                      }
                      className="w-full h-9 px-3 rounded-md border border-earth-900/15 bg-white text-xs"
                    />
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'reviews' && (
            <div className="space-y-5">
              <div className="p-4 rounded-md border border-earth-900/10 bg-felt-wool space-y-3">
                <p className="text-xs font-semibold text-earth-900">Add review</p>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    placeholder="Name"
                    value={revName}
                    onChange={(e) => setRevName(e.target.value)}
                    className="h-9 px-3 rounded-md border border-earth-900/15 bg-white text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Country"
                    value={revCountry}
                    onChange={(e) => setRevCountry(e.target.value)}
                    className="h-9 px-3 rounded-md border border-earth-900/15 bg-white text-xs"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={revLang}
                    onChange={(e) => setRevLang(e.target.value as Language)}
                    className="h-9 px-2 rounded-md border border-earth-900/15 bg-white text-xs"
                  >
                    <option value="ru">RU</option>
                    <option value="en">EN</option>
                    <option value="es">ES</option>
                    <option value="fr">FR</option>
                    <option value="pt">PT</option>
                    <option value="ur">UR</option>
                  </select>
                  <select
                    value={revRating}
                    onChange={(e) => setRevRating(Number(e.target.value))}
                    className="h-9 px-2 rounded-md border border-earth-900/15 bg-white text-xs"
                  >
                    <option value={5}>5 / 5</option>
                    <option value={4}>4 / 5</option>
                    <option value={3}>3 / 5</option>
                  </select>
                </div>
                <textarea
                  rows={2}
                  placeholder="Review text..."
                  value={revText}
                  onChange={(e) => setRevText(e.target.value)}
                  className="w-full p-2.5 rounded-md border border-earth-900/15 bg-white text-xs resize-none"
                />
                <button
                  onClick={handleAddReview}
                  className="w-full py-2 rounded-md bg-earth-900 text-white text-xs font-semibold cursor-pointer"
                >
                  Save review
                </button>
              </div>

              <div className="space-y-2">
                {adminState.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-3 rounded-md border border-earth-900/10 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="min-w-0">
                      <p className="font-semibold text-earth-900 truncate">
                        {rev.name} {rev.isDemo ? '(Sample)' : ''}
                      </p>
                      <p className="text-earth-800/60 truncate">{rev.text[lang]}</p>
                    </div>
                    <button
                      onClick={() =>
                        updateAdminState((prev) => ({
                          ...prev,
                          reviews: prev.reviews.filter((item) => item.id !== rev.id),
                        }))
                      }
                      className="p-1.5 text-red-700 hover:bg-red-50 rounded cursor-pointer shrink-0"
                      aria-label="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'media' && (
            <div className="space-y-6">
              <div className="p-4 rounded-md border border-earth-900/10 bg-felt-wool space-y-2.5">
                <p className="text-xs font-semibold text-earth-900">Add Instagram Video Link</p>
                <input
                  type="text"
                  placeholder="Title"
                  value={vidTitle}
                  onChange={(e) => setVidTitle(e.target.value)}
                  className="w-full h-9 px-3 rounded-md border border-earth-900/15 bg-white text-xs"
                />
                <input
                  type="url"
                  placeholder="https://www.instagram.com/reel/..."
                  value={vidUrl}
                  onChange={(e) => setVidUrl(e.target.value)}
                  dir="ltr"
                  className="w-full h-9 px-3 rounded-md border border-earth-900/15 bg-white text-xs"
                />
                <button
                  onClick={handleAddVideo}
                  className="w-full py-2 rounded-md bg-earth-900 text-white text-xs font-semibold cursor-pointer"
                >
                  Add video
                </button>
              </div>

              <div className="p-4 rounded-md border border-earth-900/10 bg-felt-wool space-y-2.5">
                <p className="text-xs font-semibold text-earth-900">Add Gallery Photo URL</p>
                <input
                  type="text"
                  placeholder="Photo title"
                  value={photoTitle}
                  onChange={(e) => setPhotoTitle(e.target.value)}
                  className="w-full h-9 px-3 rounded-md border border-earth-900/15 bg-white text-xs"
                />
                <input
                  type="url"
                  placeholder="https://..."
                  value={photoUrl}
                  onChange={(e) => setPhotoUrl(e.target.value)}
                  dir="ltr"
                  className="w-full h-9 px-3 rounded-md border border-earth-900/15 bg-white text-xs"
                />
                <button
                  onClick={handleAddPhoto}
                  className="w-full py-2 rounded-md bg-earth-900 text-white text-xs font-semibold cursor-pointer"
                >
                  Add photo
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-earth-900/10 flex justify-between items-center bg-felt-wool">
          <button
            onClick={resetAdminState}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-earth-800/70 hover:text-earth-900 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset defaults</span>
          </button>
          <button
            onClick={() => setIsAdminOpen(false)}
            className="px-4 py-1.5 rounded-md bg-earth-900 text-white text-xs font-semibold cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
