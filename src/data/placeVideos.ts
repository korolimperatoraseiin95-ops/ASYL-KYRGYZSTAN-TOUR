import type {LocalizedText} from '../types';
import {VIDEO_FILES} from './assets';
import {l} from './translations';

export interface PlaceVideo {
  id: string;
  title: LocalizedText;
  src: string;
  poster: string;
}

export const PLACE_VIDEOS: PlaceVideo[] = [
  {
    id: 'issyk-kul-winter',
    title: l('Иссык-Куль зимой', 'Issyk-Kul in winter', 'Issyk-Kul en invierno', 'Issyk-Koul en hiver', 'Issyk-Kul no inverno'),
    src: `${VIDEO_FILES}/issyk-kul-winter.webm`,
    poster: `${VIDEO_FILES}/issyk-kul-winter.webp`,
  },
  {
    id: 'karakol-ski',
    title: l('Каракол: на лыжах в национальном костюме', 'Karakol: skiing in national costume', 'Karakol: esquí con traje nacional', 'Karakol : à ski en costume national', 'Karakol: esqui em traje nacional'),
    src: `${VIDEO_FILES}/karakol-ski.webm`,
    poster: `${VIDEO_FILES}/karakol-ski.webp`,
  },
];
