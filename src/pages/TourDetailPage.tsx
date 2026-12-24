import {useState} from 'react';
import {ArrowLeft, Calendar, Clock, MapPin, ShieldCheck} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {UI} from '../data/translations';
import {SafeImage} from '../components/SafeImage';

export function TourDetailPage() {
  const {lang, tours, activeTourSlug, navigate, openBooking} = useApp();
  const tour = tours.find((t) => t.slug === activeTourSlug) || tours[0];
  const [selectedImage, setSelectedImage] = useState(0);

  if (!tour) return null;

  const images = tour.gallery.length > 0 ? tour.gallery : [tour.image];
  const activeSrc = images[selectedImage] || tour.image;

  return (
    <div className="pt-24 pb-20 ethno-felt-light min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <button
          onClick={() => navigate('tours')}
          className="inline-flex items-center gap-2 text-sm font-medium text-earth-800/75 hover:text-earth-900 transition-colors cursor-pointer mb-6"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
          <span>{UI.tours.backToTours[lang]}</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Gallery + Main Content */}
          <div className="lg:col-span-8">
            <div className="overflow-hidden rounded-lg aspect-[16/10] bg-felt-wool">
              <SafeImage
                src={activeSrc}
                alt={tour.title[lang]}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>

            {images.length > 1 && (
              <div className="mt-3 grid grid-cols-3 sm:grid-cols-4 gap-3">
                {images.map((src, index) => (
                  <button
                    key={`${tour.id}-img-${index}`}
                    onClick={() => setSelectedImage(index)}
                    className={`relative aspect-[4/3] overflow-hidden rounded-md cursor-pointer border-2 transition-colors ${
                      selectedImage === index ? 'border-gold-500' : 'border-transparent opacity-80 hover:opacity-100'
                    }`}
                  >
                    <SafeImage src={src} alt={`${tour.title[lang]} ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            <div className="mt-8">
              <p className="text-xs text-earth-800/65 mb-2">
                <span>{UI.tours.regions[tour.region][lang]}</span>
                <span aria-hidden="true"> · </span>
                <span>{UI.tours.categories[tour.category][lang]}</span>
                <span aria-hidden="true"> · </span>
                <span>{tour.seasons.map((s) => UI.tours.seasons[s][lang]).join(', ')}</span>
              </p>
              <h1 className="ethno-title font-display text-4xl sm:text-5xl font-semibold text-earth-900 leading-tight">
                {tour.title[lang]}
              </h1>
              <p className="mt-4 text-base text-earth-800/80 leading-relaxed max-w-2xl">
                {tour.fullDescription[lang]}
              </p>
            </div>

            {/* Route Summary */}
            <div className="mt-10 pt-8 border-t border-earth-900/10">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-earth-900 flex items-center gap-2.5">
                <MapPin className="w-5 h-5 text-gold-600 shrink-0" />
                <span>{UI.tours.routeTitle[lang]}</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-earth-800/80 leading-relaxed bg-felt-wool px-5 py-4 rounded-lg border border-earth-900/8">
                {tour.routeSummary[lang]}
              </p>
            </div>

            {/* Day-by-day Program */}
            <div className="mt-10 pt-8 border-t border-earth-900/10">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-earth-900 mb-6">
                {UI.tours.programTitle[lang]}
              </h2>
              <ol className="divide-y divide-earth-900/10">
                {tour.itinerary.map((step) => (
                  <li key={step.day} className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6">
                    <div className="sm:col-span-3 text-sm font-semibold text-gold-600 tabular-nums">
                      {UI.tours.day[lang]} {step.day}
                    </div>
                    <div className="sm:col-span-9">
                      <h3 className="text-base font-semibold text-earth-900">{step.title[lang]}</h3>
                      <p className="mt-1.5 text-sm text-earth-800/75 leading-relaxed">
                        {step.description[lang]}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Sticky Booking Summary Panel */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-24 rounded-lg border border-earth-900/12 bg-felt-wool p-6 space-y-5">
              <div>
                <p className="text-xs text-earth-800/60">{UI.tours.priceLabel[lang]}</p>
                <p className="mt-1 text-lg font-semibold text-earth-900">
                  {tour.priceNote || UI.tours.priceOnRequest[lang]}
                </p>
              </div>

              <div className="pt-4 border-t border-earth-900/10 space-y-3 text-sm text-earth-800/80">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 mt-0.5 text-gold-600 shrink-0" />
                  <div>
                    <span className="font-medium text-earth-900">{UI.tours.filterDuration[lang]}: </span>
                    <span className="tabular-nums">
                      {tour.durationDays} {UI.tours.days[lang]}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Calendar className="w-4 h-4 mt-0.5 text-gold-600 shrink-0" />
                  <div>
                    <span className="font-medium text-earth-900">{UI.tours.scheduleLabel[lang]}: </span>
                    <span>{tour.scheduleNote || UI.tours.scheduleOnRequest[lang]}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 mt-0.5 text-gold-600 shrink-0" />
                  <div>
                    <span className="font-medium text-earth-900">{UI.tours.conditionsTitle[lang]}: </span>
                    <p className="mt-1 text-xs leading-relaxed text-earth-800/75">
                      {tour.bookingConditions[lang]}
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => openBooking(tour.slug)}
                className="w-full py-3 px-5 rounded-md bg-ethno-crimson text-white text-sm font-semibold hover:bg-ethno-wine transition-colors cursor-pointer"
              >
                {UI.tours.book[lang]}
              </button>

              <p className="text-xs text-earth-800/55 leading-relaxed">
                {UI.tours.adminNote[lang]}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
