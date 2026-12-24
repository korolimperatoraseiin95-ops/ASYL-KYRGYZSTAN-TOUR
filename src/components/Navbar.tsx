import {useEffect, useRef, useState} from 'react';
import {ChevronDown, Globe, Menu, X} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {LANGUAGES, UI} from '../data/translations';
import {ShyrdakBorderStrip, TundukEmblem} from './KyrgyzOrnament';
import type {PageRoute} from '../types';

export function Navbar() {
  const {lang, setLang, route, navigate} = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const langRef = useRef<HTMLDivElement>(null);
  const moreRef = useRef<HTMLDivElement>(null);

  const currentLang = LANGUAGES.find((item) => item.code === lang) || LANGUAGES[0];
  const isHeroOverlay = route === 'home' || route === 'discover';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLangMenuOpen(false);
        setMoreOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const primaryLinks: {key: PageRoute; label: string}[] = [
    {key: 'home', label: UI.nav.home[lang]},
    {key: 'tours', label: UI.nav.tours[lang]},
    {key: 'map', label: UI.nav.mapShort[lang]},
    {key: 'culture', label: UI.nav.culture[lang]},
    {key: 'discover', label: UI.nav.discoverShort[lang]},
  ];

  const moreLinks: {key: PageRoute; label: string}[] = [
    {key: 'guide', label: UI.nav.guide[lang]},
    {key: 'gallery', label: UI.nav.gallery[lang]},
    {key: 'about', label: UI.nav.about[lang]},
    {key: 'contacts', label: UI.nav.contacts[lang]},
  ];

  const allLinks: {key: PageRoute; label: string}[] = [
    {key: 'home', label: UI.nav.home[lang]},
    {key: 'tours', label: UI.nav.tours[lang]},
    {key: 'map', label: UI.nav.map[lang]},
    {key: 'culture', label: UI.nav.culture[lang]},
    {key: 'discover', label: UI.nav.discover[lang]},
    {key: 'guide', label: UI.nav.guide[lang]},
    {key: 'gallery', label: UI.nav.gallery[lang]},
    {key: 'about', label: UI.nav.about[lang]},
    {key: 'contacts', label: UI.nav.contacts[lang]},
  ];

  const transparent = isHeroOverlay && !scrolled && !mobileOpen;

  const handleNav = (target: PageRoute) => {
    setMobileOpen(false);
    setMoreOpen(false);
    navigate(target);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        transparent
          ? 'bg-gradient-to-b from-navy-950/70 to-transparent text-white border-b border-gold-400/20'
          : 'bg-felt-ivory/96 backdrop-blur-md text-navy-900 border-b border-gold-500/25 shadow-xs'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark with subtle tunduk emblem */}
        <button
          onClick={() => handleNav('home')}
          className={`inline-flex items-center gap-2.5 font-display text-2xl font-semibold tracking-wider whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
            transparent ? 'text-white hover:text-gold-400' : 'text-navy-900 hover:text-ethno-crimson'
          }`}
        >
          <TundukEmblem
            className={`w-6 h-6 shrink-0 ${transparent ? 'text-gold-400' : 'text-gold-600'}`}
          />
          <span>ASYL TOUR</span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
          {primaryLinks.map((item) => {
            const active =
              route === item.key || (item.key === 'tours' && route === 'tour-detail');
            return (
              <button
                key={item.key}
                onClick={() => handleNav(item.key)}
                className={`relative py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  transparent
                    ? active
                      ? 'text-gold-400'
                      : 'text-white/90 hover:text-white'
                    : active
                      ? 'text-navy-900 font-semibold'
                      : 'text-navy-800/75 hover:text-navy-900'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] ${
                      transparent ? 'bg-gold-400' : 'bg-gold-500'
                    }`}
                  />
                )}
              </button>
            );
          })}

          <div ref={moreRef} className="relative">
            <button
              onClick={() => setMoreOpen((v) => !v)}
              className={`inline-flex items-center gap-1 py-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                moreLinks.some((m) => m.key === route)
                  ? transparent
                    ? 'text-gold-400'
                    : 'text-navy-900 font-semibold'
                  : transparent
                    ? 'text-white/90 hover:text-white'
                    : 'text-navy-800/75 hover:text-navy-900'
              }`}
              aria-expanded={moreOpen}
            >
              <span>{UI.nav.more[lang]}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${moreOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {moreOpen && (
              <div className="absolute end-0 mt-3 w-48 rounded-lg bg-white text-navy-900 shadow-xl border border-navy-900/10 py-1.5 asyl-modal-in">
                {moreLinks.map((item) => (
                  <button
                    key={item.key}
                    onClick={() => handleNav(item.key)}
                    className={`w-full text-start px-4 py-2 text-sm whitespace-nowrap cursor-pointer transition-colors ${
                      route === item.key
                        ? 'bg-sky-soft text-navy-900 font-semibold'
                        : 'text-navy-800 hover:bg-sky-mist'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Compact single language selector + mobile menu toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <div ref={langRef} className="relative">
            <button
              onClick={() => setLangMenuOpen((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 cursor-pointer border transition-colors ${
                transparent
                  ? 'border-white/30 text-white hover:bg-white/10'
                  : 'border-navy-900/15 text-navy-900 hover:bg-sky-mist'
              }`}
              aria-label="Select language"
              aria-expanded={langMenuOpen}
            >
              <Globe className="w-3.5 h-3.5 shrink-0" />
              <span>{currentLang.short}</span>
            </button>

            {langMenuOpen && (
              <div className="absolute end-0 mt-2 w-44 rounded-lg bg-white text-navy-900 shadow-xl border border-navy-900/10 py-1.5 asyl-modal-in z-50">
                {LANGUAGES.map((option) => (
                  <button
                    key={option.code}
                    onClick={() => {
                      setLang(option.code);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-4 py-2 text-sm cursor-pointer transition-colors ${
                      lang === option.code
                        ? 'bg-sky-soft text-navy-900 font-semibold'
                        : 'text-navy-800 hover:bg-sky-mist'
                    }`}
                  >
                    <span>{option.native}</span>
                    <span className="text-xs text-navy-800/55">{option.short}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className={`lg:hidden p-2 rounded-md cursor-pointer transition-colors ${
              transparent ? 'text-white hover:bg-white/10' : 'text-navy-900 hover:bg-sky-mist'
            }`}
            aria-label={mobileOpen ? UI.nav.close[lang] : UI.nav.menu[lang]}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white text-navy-900 border-t border-navy-900/10 shadow-xl">
          <nav className="max-w-7xl mx-auto px-5 py-4 flex flex-col divide-y divide-navy-900/5">
            {allLinks.map((item) => (
              <button
                key={item.key}
                onClick={() => handleNav(item.key)}
                className={`py-3 text-start text-base font-medium cursor-pointer transition-colors ${
                  route === item.key ? 'text-gold-600 font-semibold' : 'text-navy-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
      {!transparent && <ShyrdakBorderStrip heightClass="h-[3px]" className="opacity-85" />}
    </header>
  );
}
