export type Language = 'ru' | 'en' | 'es' | 'fr' | 'pt' | 'ko' | 'ja' | 'zh';

export type LocalizedText = Record<Language, string>;

export type PageRoute =
  | 'home'
  | 'tours'
  | 'tour-detail'
  | 'map'
  | 'culture'
  | 'discover'
  | 'guide'
  | 'gallery'
  | 'about'
  | 'contacts';

export type DestinationId =
  | 'issyk-kul'
  | 'song-kul'
  | 'ala-archa'
  | 'kel-suu'
  | 'jeti-oguz'
  | 'sary-chelek'
  | 'tash-rabat'
  | 'arslanbob'
  | 'bishkek';

export type TourCategory =
  | 'adventure'
  | 'mountain'
  | 'lakes'
  | 'ethno'
  | 'family'
  | 'cultural'
  | 'private';

export type SeasonId = 'spring' | 'summer' | 'autumn' | 'winter';

export type RegionId = 'chui' | 'issyk-kul' | 'naryn' | 'jalal-abad';

export interface Destination {
  id: DestinationId;
  region: RegionId;
  name: LocalizedText;
  regionLabel: LocalizedText;
  shortDescription: LocalizedText;
  altitude: string;
  bestSeason: SeasonId[];
  coords: [number, number];
  image: string;
}

export interface TourDay {
  day: number;
  title: LocalizedText;
  description: LocalizedText;
}

export interface Tour {
  id: string;
  slug: string;
  destinationId: DestinationId;
  region: RegionId;
  category: TourCategory;
  durationDays: number;
  seasons: SeasonId[];
  title: LocalizedText;
  shortDescription: LocalizedText;
  fullDescription: LocalizedText;
  routeSummary: LocalizedText;
  bookingConditions: LocalizedText;
  priceNote: string; // Optional editable price note by admin (empty by default = confirmed on request)
  scheduleNote: string; // Optional editable dates/availability by admin
  image: string;
  gallery: string[];
  featured: boolean;
  itinerary: TourDay[];
}

export interface ReviewItem {
  id: string;
  name: string;
  country: LocalizedText;
  language: Language;
  rating: number;
  text: LocalizedText;
  tourSlug?: string;
  initials: string;
  isDemo: boolean;
}

export interface GalleryPhoto {
  id: string;
  title: LocalizedText;
  category: 'mountains' | 'lakes' | 'yurts' | 'horses' | 'culture' | 'routes';
  location: LocalizedText;
  src: string;
}

export interface InstagramVideoItem {
  id: string;
  title: LocalizedText;
  caption: LocalizedText;
  url: string;
  thumbnail: string;
  isDemo: boolean;
}

export interface SiteSettings {
  phone: string;
  whatsappNumber: string; // Digits only for wa.me links
  instagramHandle: string;
  instagramUrl: string;
  email: string;
}

export interface AdminManagedState {
  customTours: Tour[];
  tourOverrides: Record<string, Partial<Pick<Tour, 'priceNote' | 'scheduleNote' | 'shortDescription' | 'title'>>>;
  reviews: ReviewItem[];
  gallery: GalleryPhoto[];
  instagramVideos: InstagramVideoItem[];
  settings: SiteSettings;
}

export interface TripBuilderCriteria {
  destinationId: DestinationId | 'any';
  durationRange: '1-2' | '3-5' | '6-9' | '10+';
  travelers: number;
  category: TourCategory | 'any';
  season: SeasonId | 'any';
}
