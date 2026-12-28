import {useEffect, useState, type FormEvent} from 'react';
import {MessageCircle, X} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {InstagramContactLink} from './InstagramContactLink';
import {UI} from '../data/translations';

export function BookingModal() {
  const {lang, bookingTourSlug, closeBooking, tours, buildWhatsAppUrl, hasPhoneContact} = useApp();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [country, setCountry] = useState('');
  const [selectedSlug, setSelectedSlug] = useState('');
  const [travelers, setTravelers] = useState(2);
  const [date, setDate] = useState('');
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (bookingTourSlug) {
      setSelectedSlug(
        bookingTourSlug === 'general' ? tours[0]?.slug || '' : bookingTourSlug,
      );
      setError('');
    }
  }, [bookingTourSlug, tours]);

  useEffect(() => {
    if (!bookingTourSlug) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBooking();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [bookingTourSlug, closeBooking]);

  if (!bookingTourSlug) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !country.trim() || !date.trim()) {
      setError(UI.booking.validationError[lang]);
      return;
    }
    setError('');
    const tourTitle =
      tours.find((t) => t.slug === selectedSlug)?.title[lang] || selectedSlug;
    const msg = [
      'ASYL TOUR — Booking Request',
      `${UI.booking.name[lang]}: ${name.trim()}`,
      `${UI.booking.phone[lang]}: ${phone.trim()}`,
      `${UI.booking.country[lang]}: ${country.trim()}`,
      `${UI.booking.tour[lang]}: ${tourTitle}`,
      `${UI.booking.travelers[lang]}: ${travelers}`,
      `${UI.booking.date[lang]}: ${date}`,
      comment.trim() ? `${UI.booking.comment[lang]}: ${comment.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    const url = buildWhatsAppUrl(msg);
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-earth-950/65 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      onClick={closeBooking}
    >
      <div
        className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-lg bg-white text-earth-900 shadow-2xl border border-earth-900/12 asyl-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-earth-900/10 flex items-start justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl font-semibold text-earth-900 leading-tight">
              {UI.booking.title[lang]}
            </h2>
            <p className="mt-1 text-xs text-earth-800/70">
              {hasPhoneContact ? UI.booking.subtitle[lang] : UI.contacts.instagramNote[lang]}
            </p>
          </div>
          <button
            onClick={closeBooking}
            className="p-1.5 rounded-md text-earth-800/60 hover:text-earth-900 hover:bg-felt-wool cursor-pointer"
            aria-label={UI.nav.close[lang]}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {hasPhoneContact ? (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="text-xs font-medium text-earth-800/75">
                <span>{UI.booking.name[lang]} *</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 w-full h-10 px-3 rounded-md border border-earth-900/15 bg-white text-sm text-earth-900"
                />
              </label>
              <label className="text-xs font-medium text-earth-800/75">
                <span>{UI.booking.phone[lang]} *</span>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  dir="ltr"
                  className="mt-1.5 w-full h-10 px-3 rounded-md border border-earth-900/15 bg-white text-sm text-earth-900"
                />
              </label>
              <label className="text-xs font-medium text-earth-800/75">
                <span>{UI.booking.country[lang]} *</span>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="mt-1.5 w-full h-10 px-3 rounded-md border border-earth-900/15 bg-white text-sm text-earth-900"
                />
              </label>
              <label className="text-xs font-medium text-earth-800/75">
                <span>{UI.booking.travelers[lang]}</span>
                <input
                  type="number"
                  min={1}
                  max={40}
                  value={travelers}
                  onChange={(e) => setTravelers(Math.max(1, Number(e.target.value) || 1))}
                  className="mt-1.5 w-full h-10 px-3 rounded-md border border-earth-900/15 bg-white text-sm text-earth-900 tabular-nums"
                />
              </label>
            </div>

            <label className="block text-xs font-medium text-earth-800/75">
              <span>{UI.booking.tour[lang]}</span>
              <select
                value={selectedSlug}
                onChange={(e) => setSelectedSlug(e.target.value)}
                className="mt-1.5 w-full h-10 px-3 rounded-md border border-earth-900/15 bg-white text-sm text-earth-900"
              >
                {tours.map((t) => (
                  <option key={t.id} value={t.slug}>
                    {t.title[lang]}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-xs font-medium text-earth-800/75">
              <span>{UI.booking.date[lang]} *</span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1.5 w-full h-10 px-3 rounded-md border border-earth-900/15 bg-white text-sm text-earth-900 tabular-nums"
              />
            </label>

            <label className="block text-xs font-medium text-earth-800/75">
              <span>{UI.booking.comment[lang]}</span>
              <textarea
                rows={2}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="mt-1.5 w-full p-3 rounded-md border border-earth-900/15 bg-white text-sm text-earth-900 resize-none"
              />
            </label>

            {error && <p className="text-xs font-medium text-red-700">{error}</p>}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-md bg-ethno-crimson text-white text-sm font-semibold hover:bg-ethno-wine transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-gold-400" />
              <span>{UI.booking.submit[lang]}</span>
            </button>

            <p className="text-xs text-earth-800/60 leading-relaxed">
              {UI.booking.disclaimer[lang]}
            </p>
          </form>
        ) : (
          <div className="p-6">
            <InstagramContactLink />
          </div>
        )}
      </div>
    </div>
  );
}
