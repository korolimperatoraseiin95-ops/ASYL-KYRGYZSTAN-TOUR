import {Instagram, MapPin, Phone, Settings} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {MEDIA_CREDITS} from '../data/photoCredits';
import {UI} from '../data/translations';
import {AsylLogo} from './AsylLogo';
import {ShyrdakBorderStrip} from './KyrgyzOrnament';
import type {PageRoute} from '../types';

export function Footer() {
  const {lang, navigate, adminState, setIsAdminOpen, buildWhatsAppUrl, hasPhoneContact} = useApp();

  const links: {key: PageRoute; label: string}[] = [
    {key: 'home', label: UI.nav.home[lang]},
    {key: 'tours', label: UI.nav.tours[lang]},
    {key: 'map', label: UI.nav.mapShort[lang]},
    {key: 'culture', label: UI.nav.culture[lang]},
    {key: 'discover', label: UI.nav.discoverShort[lang]},
    {key: 'guide', label: UI.nav.guide[lang]},
    {key: 'gallery', label: UI.nav.gallery[lang]},
    {key: 'about', label: UI.nav.about[lang]},
    {key: 'contacts', label: UI.nav.contacts[lang]},
  ];

  return (
    <footer className="ethno-dark-felt text-white">
      <ShyrdakBorderStrip heightClass="h-10 sm:h-14" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <button
              onClick={() => navigate('home')}
              className="inline-flex items-center gap-3 font-display text-3xl font-semibold tracking-wider text-white cursor-pointer"
            >
              <AsylLogo className="w-20 h-20 shrink-0" />
              <span>ASYL TOUR</span>
            </button>
            <p className="mt-3 text-sm text-white/70 max-w-sm leading-relaxed">
              {UI.footer.tagline[lang]}. Discover Kyrgyzstan · Experience Nomadic Culture · Explore the Mountains.
            </p>
            <div className="mt-6 flex items-center gap-4">
              <a
                href={adminState.settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-medium text-white/80 hover:text-gold-400 transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>{adminState.settings.instagramHandle}</span>
              </a>
              {hasPhoneContact && (
                <>
                  <span className="text-white/25" aria-hidden="true">·</span>
                  <a
                    href={buildWhatsAppUrl('Hello ASYL TOUR!')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-white/80 hover:text-gold-400 transition-colors"
                  >
                    WhatsApp
                  </a>
                </>
              )}
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-gold-400 mb-4">
              {UI.footer.navigation[lang]}
            </h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-white/75">
              {links.map((item) => (
                <li key={item.key}>
                  <button
                    onClick={() => navigate(item.key)}
                    className="hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-gold-400 mb-4">
              {UI.footer.contacts[lang]}
            </h3>
            <div className="space-y-3 text-sm text-white/75">
              <p className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 text-gold-400 shrink-0" />
                <span>{UI.contacts.addressValue[lang]}</span>
              </p>
              {hasPhoneContact && (
                <p className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-gold-400 shrink-0" />
                  <span dir="ltr" className="tabular-nums">{adminState.settings.phone}</span>
                </p>
              )}
              <p className="text-xs text-white/55">{UI.contacts.hoursValue[lang]}</p>
            </div>
          </div>
        </div>

        <details className="mt-10 text-xs text-white/55">
          <summary className="cursor-pointer hover:text-gold-400 transition-colors">
            {UI.footer.mediaCredits[lang]}
          </summary>
          <p className="mt-3">{UI.footer.mediaResized[lang]}</p>
          <ul className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1.5">
            {MEDIA_CREDITS.map((credit) => (
              <li key={credit.page} className="break-words">
                <a href={credit.page} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
                  {credit.title}
                </a>{' '}
                — {credit.author},{' '}
                {credit.licenseUrl ? (
                  <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-white">
                    {credit.license}
                  </a>
                ) : (
                  credit.license
                )}
              </li>
            ))}
          </ul>
        </details>

        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>
            © {new Date().getFullYear()} ASYL TOUR / АСЫЛ ТУР. {UI.footer.rights[lang]}
          </p>
          <button
            onClick={() => setIsAdminOpen(true)}
            className="inline-flex items-center gap-1.5 text-white/55 hover:text-gold-400 transition-colors cursor-pointer"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>{UI.footer.adminAccess[lang]}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
