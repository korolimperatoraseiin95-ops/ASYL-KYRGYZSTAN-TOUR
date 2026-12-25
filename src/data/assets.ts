// Honors the base path, so files also load when the site lives in a subfolder (GitHub Pages).
const ASSETS = `${import.meta.env.BASE_URL}src/assets`;

// Real photos from Wikimedia Commons. Authors and licenses are listed in photoCredits.ts.
export const MEDIA = {
  alaArcha: `${ASSETS}/photos/ala-archa.jpg`,
  alaArchaGorge: `${ASSETS}/photos/ala-archa-gorge.jpg`,
  issykKul: `${ASSETS}/photos/issyk-kul.jpg`,
  songKul: `${ASSETS}/photos/song-kul.jpg`,
  songKulYurts: `${ASSETS}/photos/song-kul-yurts.jpg`,
  kelSuu: `${ASSETS}/photos/kel-suu.jpg`,
  kelSuuCliffs: `${ASSETS}/photos/kel-suu-cliffs.jpg`,
  jetiOguz: `${ASSETS}/photos/jeti-oguz.jpg`,
  jetiOguzCanyon: `${ASSETS}/photos/jeti-oguz-canyon.jpg`,
  horses: `${ASSETS}/photos/horses-jeti-oguz.jpg`,
  altynArashan: `${ASSETS}/photos/horses-altyn-arashan.jpg`,
  saryChelek: `${ASSETS}/photos/sary-chelek.jpg`,
  tashRabat: `${ASSETS}/photos/tash-rabat.jpg`,
  tashRabatValley: `${ASSETS}/photos/tash-rabat-valley.jpg`,
  arslanbob: `${ASSETS}/photos/arslanbob.jpg`,
  bishkek: `${ASSETS}/photos/bishkek.jpg`,
  shyrdak: `${ASSETS}/photos/shyrdak.jpg`,
  yurtInterior: `${ASSETS}/photos/yurt-interior.jpg`,
  yurtBreakfast: `${ASSETS}/photos/yurt-breakfast.jpg`,
  beshbarmak: `${ASSETS}/photos/beshbarmak.jpg`,
  komuz: `${ASSETS}/photos/komuz.jpg`,
  kokBoru: `${ASSETS}/photos/kok-boru.jpg`,
  eagleHunters: `${ASSETS}/photos/eagle-hunters.jpg`,
  akKalpak: `${ASSETS}/photos/ak-kalpak.jpg`,
} as const;

export const VIDEO_FILES = `${ASSETS}/videos`;
