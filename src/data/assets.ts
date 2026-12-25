// Honors the base path, so images also load when the site lives in a subfolder (GitHub Pages).
const IMAGES = `${import.meta.env.BASE_URL}src/assets/images`;

export const MEDIA = {
  heroMountains: `${IMAGES}/hero_kyrgyz_mountains_1798096105417.jpg`,
  issykkulLake: `${IMAGES}/issykkul_alpine_lake_1798096106805.jpg`,
  songkulYurts: `${IMAGES}/songkul_yurts_jailoo_1798096107501.jpg`,
  horsesRider: `${IMAGES}/kyrgyz_horses_rider_1798096106891.jpg`,
  jetiOguz: `${IMAGES}/jeti_oguz_red_rocks_1798096109855.jpg`,
  cultureShyrdak: `${IMAGES}/kyrgyz_culture_shyrdak_1798096109421.jpg`,
} as const;
