export interface MediaCredit {
  title: string;
  author: string;
  license: string;
  licenseUrl?: string;
  page: string;
}

// Most of these licenses require naming the author, so keep this list in step with the files in use.
export const MEDIA_CREDITS: MediaCredit[] = [
  {title: "Ala Archa 1", author: "Mass Ave 975", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", page: "https://commons.wikimedia.org/wiki/File:Ala_Archa_1.JPG"},
  {title: "Ала-Арча сверху (3)", author: "Nikolai Bulykin", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:%D0%90%D0%BB%D0%B0-%D0%90%D1%80%D1%87%D0%B0_%D1%81%D0%B2%D0%B5%D1%80%D1%85%D1%83_(3).jpg"},
  {title: "Lake Issyk-Kul, Kyrgyzstan", author: "Bgag", license: "CC0", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", page: "https://commons.wikimedia.org/wiki/File:Lake_Issyk-Kul,_Kyrgyzstan.jpg"},
  {title: "Song-Kul 2015 02", author: "Thomas Holbach", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", page: "https://commons.wikimedia.org/wiki/File:Song-Kul_2015_02.jpg"},
  {title: "Song-Kul, Kyrgyzstan (Unsplash)", author: "Oziel Gómez ozgomz", license: "CC0", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", page: "https://commons.wikimedia.org/wiki/File:Song-Kul,_Kyrgyzstan_(Unsplash).jpg"},
  {title: "Kol-Suu", author: "Eventyrlys", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Kol-Suu.jpg"},
  {title: "Кель-Суу - panoramio (3)", author: "Калачев Сергей", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0", page: "https://commons.wikimedia.org/wiki/File:%D0%9A%D0%B5%D0%BB%D1%8C-%D0%A1%D1%83%D1%83_-_panoramio_(3).jpg"},
  {title: "Jeti-Ögüz Rocks 7", author: "Adam Harangozó", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Jeti-%C3%96g%C3%BCz_Rocks_7.jpg"},
  {title: "Jeti-Ögüz Rocks - Issyk-Kul Region, Jeti-Oguz District", author: "Jiří Komárek", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Jeti-%C3%96g%C3%BCz_Rocks_-_Issyk-Kul_Region,_Jeti-Oguz_District.jpg"},
  {title: "Horses in Jeti-Ögüz Rocks", author: "Bgag", license: "CC0", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", page: "https://commons.wikimedia.org/wiki/File:Horses_in_Jeti-%C3%96g%C3%BCz_Rocks.jpg"},
  {title: "Horses at Altyn Arashan, Kyrgyzstan", author: "Adam Harangozó", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Horses_at_Altyn_Arashan,_Kyrgyzstan.jpg"},
  {title: "Sary Chelek Lake", author: "Kondephy", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Sary_Chelek_Lake.jpg"},
  {title: "Tash Rabat September 2012", author: "Martin Jung", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", page: "https://commons.wikimedia.org/wiki/File:Tash_Rabat_September_2012.jpg"},
  {title: "Tash Rabat", author: "WikiTofu", license: "CC BY-SA 3.0 de", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en", page: "https://commons.wikimedia.org/wiki/File:Tash_Rabat.JPG"},
  {title: "Arslanbob way to large waterfall", author: "Kondephy", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Arslanbob_way_to_large_waterfall.jpg"},
  {title: "Ala-Too Square in Bishkek", author: "Adam Harangozó", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Ala-Too_Square_in_Bishkek.jpg"},
  {title: "Shyrdak on floor", author: "Firespeaker", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", page: "https://commons.wikimedia.org/wiki/File:Shyrdak_on_floor.jpg"},
  {title: "Yurt from the inside (2025-03-26; 2)", author: "Incall", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Yurt_from_the_inside_(2025-03-26;_2).jpg"},
  {title: "Breakfast in a yurt, with the sun shining in", author: "Peretz Partensky from San Francisco, USA", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0", page: "https://commons.wikimedia.org/wiki/File:Breakfast_in_a_yurt,_with_the_sun_shining_in.jpg"},
  {title: "Beshbarmak1", author: "Arthoum", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Beshbarmak1.jpg"},
  {title: "Kyrgyz komuzes (2025-203-26)", author: "Incall", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Kyrgyz_komuzes_(2025-203-26).jpg"},
  {title: "Kok-boru, Kyrgyzstan", author: "Helen Owl", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:Kok-boru,_Kyrgyzstan.jpg"},
  {title: "Berkutchi at the world nomad games", author: "Adeenn", license: "CC0", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", page: "https://commons.wikimedia.org/wiki/File:Berkutchi_at_the_world_nomad_games.jpg"},
  {title: "White Kyrgyz Ak-kalpak hat", author: "Nurlan kyzy Anargul TSI", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:White_Kyrgyz_Ak-kalpak_hat.jpg"},
  {title: "Предновогодний Иссык-Куль, 2022", author: "Doc Hillman", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:%D0%9F%D1%80%D0%B5%D0%B4%D0%BD%D0%BE%D0%B2%D0%BE%D0%B3%D0%BE%D0%B4%D0%BD%D0%B8%D0%B9_%D0%98%D1%81%D1%81%D1%8B%D0%BA-%D0%9A%D1%83%D0%BB%D1%8C,_2022.mpg"},
  {title: "Спуск на лыжах в национальном кыргызском костюме Дианы Войт на горнолыжной базе Каракол", author: "NikolaiVoit", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", page: "https://commons.wikimedia.org/wiki/File:%D0%A1%D0%BF%D1%83%D1%81%D0%BA_%D0%BD%D0%B0_%D0%BB%D1%8B%D0%B6%D0%B0%D1%85_%D0%B2_%D0%BD%D0%B0%D1%86%D0%B8%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D0%BE%D0%BC_%D0%BA%D1%8B%D1%80%D0%B3%D1%8B%D0%B7%D1%81%D0%BA%D0%BE%D0%BC_%D0%BA%D0%BE%D1%81%D1%82%D1%8E%D0%BC%D0%B5_%D0%94%D0%B8%D0%B0%D0%BD%D1%8B_%D0%92%D0%BE%D0%B9%D1%82_%D0%BD%D0%B0_%D0%B3%D0%BE%D1%80%D0%BD%D0%BE%D0%BB%D1%8B%D0%B6%D0%BD%D0%BE%D0%B9_%D0%B1%D0%B0%D0%B7%D0%B5_%D0%9A%D0%B0%D1%80%D0%B0%D0%BA%D0%BE%D0%BB.webm"},
  {title: "Ala-Köl", author: "Ondřej Žváček", license: "CC BY 2.5", licenseUrl: "https://creativecommons.org/licenses/by/2.5", page: "https://commons.wikimedia.org/wiki/File:Ala-K%C3%B6l.jpg"},
  {title: "Pik Karakolskiy", author: "Tadeáš Gregor", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", page: "https://commons.wikimedia.org/wiki/File:Pik_Karakolskiy.JPG"},
  {title: "Lake Ala Kul Trek (Kyrgyzstan, August 2019) - 15 (50566071972)", author: "Bruno Rijsman", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0", page: "https://commons.wikimedia.org/wiki/File:Lake_Ala_Kul_Trek_(Kyrgyzstan,_August_2019)_-_15_(50566071972).jpg"},
];
