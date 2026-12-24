import {useEffect, useRef, useState, type FormEvent} from 'react';
import L from 'leaflet';
import {Clock, Instagram, MapPin, MessageCircle, Phone} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {UI} from '../data/translations';

const OFFICE_COORDS: [number, number] = [42.8753, 74.6143]; // Bishkek, Usenbaeva St 106 area near TSUM / Beren Gold

export function ContactsPage() {
  const {lang, adminState, buildWhatsAppUrl} = useApp();
  const mapRef = useRef<HTMLDivElement>(null);
  const instanceRef = useRef<L.Map | null>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!mapRef.current || instanceRef.current) return;
    const map = L.map(mapRef.current, {
      center: OFFICE_COORDS,
      zoom: 15,
      scrollWheelZoom: false,
    });
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      maxZoom: 19,
    }).addTo(map);

    const icon = L.divIcon({
      className: 'asyl-custom-marker',
      html: `<div class="asyl-map-pin active" title="ASYL TOUR">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
      </div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
    });

    L.marker(OFFICE_COORDS, {icon})
      .addTo(map)
      .bindPopup(
        `<div style="padding:10px 12px;font-family:Manrope,sans-serif;">
          <strong style="color:#0F2942;font-size:13px;">ASYL TOUR / АСЫЛ ТУР</strong>
          <div style="color:#334155;font-size:12px;margin-top:3px;">Усенбаева, 106, офис 501</div>
        </div>`,
      )
      .openPopup();

    instanceRef.current = map;
    return () => {
      map.remove();
      instanceRef.current = null;
    };
  }, []);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setError(UI.booking.validationError[lang]);
      return;
    }
    setError('');
    const text = `ASYL TOUR Contact Request\nName: ${name.trim()}\nPhone/WhatsApp: ${phone.trim()}\nMessage: ${message.trim()}`;
    const url = buildWhatsAppUrl(text);
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  return (
    <div className="pt-24 pb-20 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="pb-10 border-b border-navy-900/10 max-w-3xl">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-navy-900">
            {UI.contacts.title[lang]}
          </h1>
          <p className="mt-3 text-base text-navy-800/75 leading-relaxed">
            {UI.contacts.subtitle[lang]}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Office Details + Form */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-5 text-sm">
              <div>
                <p className="text-xs font-semibold text-gold-600 mb-1">ASYL TOUR / АСЫЛ ТУР</p>
                <p className="flex items-start gap-2.5 text-navy-900 leading-relaxed">
                  <MapPin className="w-4 h-4 mt-1 text-navy-800/60 shrink-0" />
                  <span>{UI.contacts.addressValue[lang]}</span>
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-navy-800/60 mb-1">
                  {UI.contacts.hoursLabel[lang]}
                </p>
                <p className="flex items-start gap-2.5 text-navy-900">
                  <Clock className="w-4 h-4 mt-0.5 text-navy-800/60 shrink-0" />
                  <span>{UI.contacts.hoursValue[lang]}</span>
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-navy-800/60 mb-1">
                  {UI.contacts.phoneLabel[lang]}
                </p>
                <p className="flex items-center gap-2.5 text-navy-900 font-medium tabular-nums">
                  <Phone className="w-4 h-4 text-navy-800/60 shrink-0" />
                  <span dir="ltr">{adminState.settings.phone}</span>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={buildWhatsAppUrl('Hello ASYL TOUR!')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-navy-900 text-white text-xs font-semibold hover:bg-navy-800 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-gold-400" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={adminState.settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-navy-900/20 text-navy-900 text-xs font-semibold hover:bg-sky-mist transition-colors"
                >
                  <Instagram className="w-4 h-4 text-gold-600" />
                  <span>{adminState.settings.instagramHandle}</span>
                </a>
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-6 rounded-lg border border-navy-900/12 bg-sky-mist space-y-4"
            >
              <h2 className="font-display text-2xl font-semibold text-navy-900">
                {UI.contacts.contactBtn[lang]}
              </h2>

              <label className="block text-xs font-medium text-navy-800/75">
                <span>{UI.booking.name[lang]}</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-1.5 w-full h-10 px-3 rounded-md border border-navy-900/15 bg-white text-sm text-navy-900 focus:border-sky-brand focus:outline-none"
                />
              </label>

              <label className="block text-xs font-medium text-navy-800/75">
                <span>{UI.booking.phone[lang]}</span>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  dir="ltr"
                  className="mt-1.5 w-full h-10 px-3 rounded-md border border-navy-900/15 bg-white text-sm text-navy-900 focus:border-sky-brand focus:outline-none"
                />
              </label>

              <label className="block text-xs font-medium text-navy-800/75">
                <span>{UI.contacts.messageLabel[lang]}</span>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="mt-1.5 w-full p-3 rounded-md border border-navy-900/15 bg-white text-sm text-navy-900 focus:border-sky-brand focus:outline-none resize-none"
                />
              </label>

              {error && <p className="text-xs font-medium text-red-700">{error}</p>}

              <button
                type="submit"
                className="w-full py-2.5 px-5 rounded-md bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors cursor-pointer"
              >
                {UI.booking.submit[lang]}
              </button>
              <p className="text-xs text-navy-800/60">{UI.contacts.formSentNote[lang]}</p>
            </form>
          </div>

          {/* Office Map */}
          <div className="lg:col-span-7 rounded-lg overflow-hidden border border-navy-900/12 min-h-[420px] bg-sky-soft">
            <div ref={mapRef} className="w-full h-full min-h-[420px]" />
          </div>
        </div>
      </div>
    </div>
  );
}
