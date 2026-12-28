import {lazy, Suspense, useMemo, useState, type FormEvent} from 'react';
import {Clock, Instagram, MapPin, MessageCircle, Phone} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {InstagramContactLink} from '../components/InstagramContactLink';
import {UI} from '../data/translations';

// The map library is large, so it loads only with the pages that show a map
const EthnoMap = lazy(() => import('../components/EthnoMap'));

const OFFICE_COORDS: [number, number] = [42.8762351, 74.613112]; // Beren Gold, Usenbaeva St 106, Bishkek (OpenStreetMap)

export function ContactsPage() {
  const {lang, adminState, buildWhatsAppUrl, hasPhoneContact} = useApp();
  const officePoint = useMemo(() => [{id: 'office', coords: OFFICE_COORDS, label: 'ASYL TOUR'}], []);
  const officePopup = useMemo(
    () => ({title: 'ASYL TOUR / АСЫЛ ТУР', text: UI.contacts.addressValue[lang]}),
    [lang],
  );

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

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
    <div className="pt-24 pb-20 ethno-felt-light min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="pb-10 border-b border-earth-900/10 max-w-3xl">
          <h1 className="ethno-title font-display text-4xl sm:text-5xl font-semibold text-earth-900">
            {UI.contacts.title[lang]}
          </h1>
          <p className="mt-3 text-base text-earth-800/75 leading-relaxed">
            {UI.contacts.subtitle[lang]}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Office Details + Form */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-5 text-sm">
              <div>
                <p className="text-xs font-semibold text-gold-600 mb-1">ASYL TOUR / АСЫЛ ТУР</p>
                <p className="flex items-start gap-2.5 text-earth-900 leading-relaxed">
                  <MapPin className="w-4 h-4 mt-1 text-earth-800/60 shrink-0" />
                  <span>{UI.contacts.addressValue[lang]}</span>
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-earth-800/60 mb-1">
                  {UI.contacts.hoursLabel[lang]}
                </p>
                <p className="flex items-start gap-2.5 text-earth-900">
                  <Clock className="w-4 h-4 mt-0.5 text-earth-800/60 shrink-0" />
                  <span>{UI.contacts.hoursValue[lang]}</span>
                </p>
              </div>
              {hasPhoneContact && (
                <div>
                  <p className="text-xs font-semibold text-earth-800/60 mb-1">
                    {UI.contacts.phoneLabel[lang]}
                  </p>
                  <p className="flex items-center gap-2.5 text-earth-900 font-medium tabular-nums">
                    <Phone className="w-4 h-4 text-earth-800/60 shrink-0" />
                    <span dir="ltr">{adminState.settings.phone}</span>
                  </p>
                </div>
              )}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                {hasPhoneContact && (
                  <a
                    href={buildWhatsAppUrl('Hello ASYL TOUR!')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-ethno-crimson text-white text-xs font-semibold hover:bg-ethno-wine transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-gold-400" />
                    <span>WhatsApp</span>
                  </a>
                )}
                <a
                  href={adminState.settings.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-earth-900/20 text-earth-900 text-xs font-semibold hover:bg-felt-wool transition-colors"
                >
                  <Instagram className="w-4 h-4 text-gold-600" />
                  <span>{adminState.settings.instagramHandle}</span>
                </a>
              </div>
            </div>

            {hasPhoneContact ? (
              <form
                onSubmit={handleSubmit}
                className="p-6 rounded-lg border border-earth-900/12 bg-felt-wool space-y-4"
              >
                <h2 className="font-display text-2xl font-semibold text-earth-900">
                  {UI.contacts.contactBtn[lang]}
                </h2>

                <label className="block text-xs font-medium text-earth-800/75">
                  <span>{UI.booking.name[lang]}</span>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1.5 w-full h-10 px-3 rounded-md border border-earth-900/15 bg-white text-sm text-earth-900 focus:border-ethno-indigo focus:outline-none"
                  />
                </label>

                <label className="block text-xs font-medium text-earth-800/75">
                  <span>{UI.booking.phone[lang]}</span>
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    dir="ltr"
                    className="mt-1.5 w-full h-10 px-3 rounded-md border border-earth-900/15 bg-white text-sm text-earth-900 focus:border-ethno-indigo focus:outline-none"
                  />
                </label>

                <label className="block text-xs font-medium text-earth-800/75">
                  <span>{UI.contacts.messageLabel[lang]}</span>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="mt-1.5 w-full p-3 rounded-md border border-earth-900/15 bg-white text-sm text-earth-900 focus:border-ethno-indigo focus:outline-none resize-none"
                  />
                </label>

                {error && <p className="text-xs font-medium text-red-700">{error}</p>}

                <button
                  type="submit"
                  className="w-full py-2.5 px-5 rounded-md bg-ethno-crimson text-white text-sm font-semibold hover:bg-ethno-wine transition-colors cursor-pointer"
                >
                  {UI.booking.submit[lang]}
                </button>
                <p className="text-xs text-earth-800/60">{UI.contacts.formSentNote[lang]}</p>
              </form>
            ) : (
              <div className="p-6 rounded-lg border border-earth-900/12 bg-felt-wool space-y-4">
                <p className="text-sm text-earth-800/85">{UI.contacts.instagramNote[lang]}</p>
                <InstagramContactLink />
              </div>
            )}
          </div>

          {/* Office Map */}
          <div className="lg:col-span-7 relative rounded-lg overflow-hidden border border-earth-900/12 min-h-[420px] bg-felt-warm">
            <Suspense fallback={null}>
              <EthnoMap
                points={officePoint}
                center={OFFICE_COORDS}
                zoom={15.6}
                pitch={50}
                lang={lang}
                scrollZoom={false}
                popup={officePopup}
                className="absolute inset-0"
              />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
