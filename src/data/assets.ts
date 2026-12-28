// Honors the base path, so files also load when the site lives in a subfolder (GitHub Pages).
const ASSETS = `${import.meta.env.BASE_URL}src/assets`;

// Real photos from Wikimedia Commons. Authors and licenses are listed in photoCredits.ts.
export const MEDIA = {
  alaArcha: `${ASSETS}/photos/ala-archa.webp`,
  alaArchaGorge: `${ASSETS}/photos/ala-archa-gorge.webp`,
  issykKul: `${ASSETS}/photos/issyk-kul.webp`,
  songKul: `${ASSETS}/photos/song-kul.webp`,
  songKulYurts: `${ASSETS}/photos/song-kul-yurts.webp`,
  kelSuu: `${ASSETS}/photos/kel-suu.webp`,
  kelSuuCliffs: `${ASSETS}/photos/kel-suu-cliffs.webp`,
  jetiOguz: `${ASSETS}/photos/jeti-oguz.webp`,
  jetiOguzCanyon: `${ASSETS}/photos/jeti-oguz-canyon.webp`,
  horses: `${ASSETS}/photos/horses-jeti-oguz.webp`,
  altynArashan: `${ASSETS}/photos/horses-altyn-arashan.webp`,
  saryChelek: `${ASSETS}/photos/sary-chelek.webp`,
  tashRabat: `${ASSETS}/photos/tash-rabat.webp`,
  tashRabatValley: `${ASSETS}/photos/tash-rabat-valley.webp`,
  arslanbob: `${ASSETS}/photos/arslanbob.webp`,
  bishkek: `${ASSETS}/photos/bishkek.webp`,
  shyrdak: `${ASSETS}/photos/shyrdak.webp`,
  yurtInterior: `${ASSETS}/photos/yurt-interior.webp`,
  yurtBreakfast: `${ASSETS}/photos/yurt-breakfast.webp`,
  beshbarmak: `${ASSETS}/photos/beshbarmak.webp`,
  komuz: `${ASSETS}/photos/komuz.webp`,
  kokBoru: `${ASSETS}/photos/kok-boru.webp`,
  eagleHunters: `${ASSETS}/photos/eagle-hunters.webp`,
  akKalpak: `${ASSETS}/photos/ak-kalpak.webp`,
  karakolPeak: `${ASSETS}/photos/karakol-peak.webp`,
  mountainRiver: `${ASSETS}/photos/mountain-river.webp`,
} as const;

/** Ala-Köl lake above Karakol. HeroScene animates its water and clouds. */
export const HERO_SCENE = `${ASSETS}/hero/ala-kul.webp`;

export const VIDEO_FILES = `${ASSETS}/videos`;
