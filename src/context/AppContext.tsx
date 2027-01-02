import {createContext, useContext, useEffect, useMemo, useState, type ReactNode} from 'react';
import type {
  AdminManagedState,
  DestinationId,
  Language,
  PageRoute,
  Tour,
} from '../types';
import {
  DEFAULT_DEMO_REVIEWS,
  DEFAULT_GALLERY_PHOTOS,
  DEFAULT_INSTAGRAM_VIDEOS,
  DEFAULT_SITE_SETTINGS,
} from '../data/content';
import {TOURS} from '../data/tours';
import {PLACEHOLDER_WHATSAPP} from '../data/features';
import {fillLanguages, LANGUAGES} from '../data/translations';

const LANG_STORAGE_KEY = 'asyl_tour_lang';
const ADMIN_STORAGE_KEY = 'asyl_tour_admin_state_v1';

const DEFAULT_ADMIN_STATE: AdminManagedState = {
  customTours: [],
  tourOverrides: {},
  reviews: DEFAULT_DEMO_REVIEWS,
  gallery: DEFAULT_GALLERY_PHOTOS,
  instagramVideos: DEFAULT_INSTAGRAM_VIDEOS,
  settings: DEFAULT_SITE_SETTINGS,
};

function loadInitialLang(): Language {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved && LANGUAGES.some((l) => l.code === saved)) {
      return saved as Language;
    }
  } catch {
    // ignore storage errors
  }
  return 'ru';
}

// Raise this when the built-in reviews, photos or videos change.
const CONTENT_VERSION = 2;
const BUILT_IN_ID = /^(demo-rev|g|ig)-\d{1,2}$/;

// Keeps what the owner added in the admin panel and swaps outdated built-in items for the current ones.
function refreshBuiltIns<T extends {id: string}>(saved: T[] | undefined, current: T[], isCurrent: boolean): T[] {
  if (!Array.isArray(saved) || saved.length === 0) return current;
  if (isCurrent) return saved;
  return [...saved.filter((item) => !BUILT_IN_ID.test(item.id)), ...current];
}

function loadInitialAdminState(): AdminManagedState {
  try {
    const raw = localStorage.getItem(ADMIN_STORAGE_KEY);
    if (!raw) return DEFAULT_ADMIN_STATE;
    const parsed = fillLanguages(JSON.parse(raw)) as Partial<AdminManagedState> & {contentVersion?: number};
    const isCurrent = parsed.contentVersion === CONTENT_VERSION;
    return {
      customTours: Array.isArray(parsed.customTours) ? parsed.customTours : [],
      tourOverrides: parsed.tourOverrides && typeof parsed.tourOverrides === 'object' ? parsed.tourOverrides : {},
      reviews: refreshBuiltIns(parsed.reviews, DEFAULT_DEMO_REVIEWS, isCurrent),
      gallery: refreshBuiltIns(parsed.gallery, DEFAULT_GALLERY_PHOTOS, isCurrent),
      instagramVideos: refreshBuiltIns(parsed.instagramVideos, DEFAULT_INSTAGRAM_VIDEOS, isCurrent),
      settings: {...DEFAULT_SITE_SETTINGS, ...(parsed.settings || {})},
    };
  } catch {
    return DEFAULT_ADMIN_STATE;
  }
}

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  route: PageRoute;
  activeTourSlug: string | null;
  tourDestinationFilter: DestinationId | 'all';
  setTourDestinationFilter: (dest: DestinationId | 'all') => void;
  navigate: (route: PageRoute, options?: {tourSlug?: string; destination?: DestinationId | 'all'}) => void;
  tours: Tour[];
  adminState: AdminManagedState;
  updateAdminState: (updater: (prev: AdminManagedState) => AdminManagedState) => void;
  resetAdminState: () => void;
  // Modals & Drawers
  isBuilderOpen: boolean;
  setIsBuilderOpen: (open: boolean) => void;
  bookingTourSlug: string | null;
  openBooking: (tourSlug?: string) => void;
  closeBooking: () => void;
  isInstagramOpen: boolean;
  setIsInstagramOpen: (open: boolean) => void;
  isAdminOpen: boolean;
  setIsAdminOpen: (open: boolean) => void;
  isAssistantOpen: boolean;
  setIsAssistantOpen: (open: boolean) => void;
  buildWhatsAppUrl: (message: string) => string;
  /** False on the published site while the phone is still a placeholder; contacts then go to Instagram. */
  hasPhoneContact: boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({children}: {children: ReactNode}) {
  const [lang, setLangState] = useState<Language>(loadInitialLang);
  const [route, setRoute] = useState<PageRoute>('home');
  const [activeTourSlug, setActiveTourSlug] = useState<string | null>(null);
  const [tourDestinationFilter, setTourDestinationFilter] = useState<DestinationId | 'all'>('all');
  const [adminState, setAdminState] = useState<AdminManagedState>(loadInitialAdminState);

  const [isBuilderOpen, setIsBuilderOpen] = useState(false);
  const [bookingTourSlug, setBookingTourSlug] = useState<string | null>(null);
  const [isInstagramOpen, setIsInstagramOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
    document.documentElement.dir = 'ltr';
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(
        ADMIN_STORAGE_KEY,
        JSON.stringify({...adminState, contentVersion: CONTENT_VERSION}),
      );
    } catch {
      // ignore
    }
  }, [adminState]);

  const setLang = (next: Language) => {
    setLangState(next);
  };

  const navigate = (
    nextRoute: PageRoute,
    options?: {tourSlug?: string; destination?: DestinationId | 'all'},
  ) => {
    if (options?.tourSlug) {
      setActiveTourSlug(options.tourSlug);
    } else if (nextRoute !== 'tour-detail') {
      setActiveTourSlug(null);
    }
    if (options?.destination) {
      setTourDestinationFilter(options.destination);
    } else if (nextRoute !== 'tours') {
      setTourDestinationFilter('all');
    }
    setRoute(nextRoute);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const tours = useMemo<Tour[]>(() => {
    const mergedBase = TOURS.map((tour) => {
      const ov = adminState.tourOverrides[tour.slug];
      if (!ov) return tour;
      return {
        ...tour,
        priceNote: ov.priceNote !== undefined ? ov.priceNote : tour.priceNote,
        scheduleNote: ov.scheduleNote !== undefined ? ov.scheduleNote : tour.scheduleNote,
        title: ov.title || tour.title,
        shortDescription: ov.shortDescription || tour.shortDescription,
      };
    });
    return [...mergedBase, ...adminState.customTours];
  }, [adminState.tourOverrides, adminState.customTours]);

  const updateAdminState = (updater: (prev: AdminManagedState) => AdminManagedState) => {
    setAdminState((prev) => updater(prev));
  };

  const resetAdminState = () => {
    setAdminState(DEFAULT_ADMIN_STATE);
    try {
      localStorage.removeItem(ADMIN_STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const openBooking = (tourSlug?: string) => {
    setBookingTourSlug(tourSlug || 'general');
  };

  const closeBooking = () => setBookingTourSlug(null);

  const cleanPhone = adminState.settings.whatsappNumber.replace(/\D/g, '') || PLACEHOLDER_WHATSAPP;
  const hasPhoneContact = import.meta.env.MODE !== 'pages' || cleanPhone !== PLACEHOLDER_WHATSAPP;

  const buildWhatsAppUrl = (message: string) => {
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
  };

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        route,
        activeTourSlug,
        tourDestinationFilter,
        setTourDestinationFilter,
        navigate,
        tours,
        adminState,
        updateAdminState,
        resetAdminState,
        isBuilderOpen,
        setIsBuilderOpen,
        bookingTourSlug,
        openBooking,
        closeBooking,
        isInstagramOpen,
        setIsInstagramOpen,
        isAdminOpen,
        setIsAdminOpen,
        isAssistantOpen,
        setIsAssistantOpen,
        buildWhatsAppUrl,
        hasPhoneContact,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
