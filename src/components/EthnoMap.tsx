import {useEffect, useRef, useState} from 'react';
import {Loader2} from 'lucide-react';
import {Map as BaseMap, Marker, NavigationControl, Popup, setWorkerUrl} from 'maplibre-gl';
import type {ExpressionSpecification} from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url';
import 'maplibre-gl/dist/maplibre-gl.css';
import type {Language} from '../types';

setWorkerUrl(workerUrl);

export interface MapPoint {
  id: string;
  /** Latitude, longitude */
  coords: [number, number];
  label: string;
}

interface EthnoMapProps {
  points: MapPoint[];
  center: [number, number];
  zoom: number;
  lang: Language;
  className?: string;
  selectedId?: string;
  onSelect?: (id: string) => void;
  /** Camera tilt in degrees; shows buildings in 3D when zoomed in */
  pitch?: number;
  scrollZoom?: boolean;
  /** Text lines of a popup opened at the first point */
  popup?: {title: string; text: string};
}

const MOUNTAIN_ICON = '<path d="m8 3 4 8 5-5 5 15H2L8 3z"/>';
const OFFICE_ICON =
  '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>';

const toLngLat = ([lat, lng]: [number, number]): [number, number] => [lng, lat];

/** Show place names in the site language and tint the base style with the felt palette. */
function applyStyle(map: BaseMap, lang: Language) {
  for (const layer of map.getStyle().layers) {
    if (layer.type === 'symbol' && JSON.stringify(layer.layout?.['text-field'] ?? '').includes('name')) {
      const localName: ExpressionSpecification = ['coalesce', ['get', `name:${lang}`], ['get', 'name:latin'], ['get', 'name']];
      // The map data says "Киргизия" in Russian; the site uses the official name
      map.setLayoutProperty(
        layer.id,
        'text-field',
        lang === 'ru'
          ? ['case', ['==', ['get', 'name:en'], 'Kyrgyzstan'], 'Кыргызстан', localName]
          : localName,
      );
    }
    if (layer.type === 'background') map.setPaintProperty(layer.id, 'background-color', '#f7ecd6');
    if (layer.id === 'water') map.setPaintProperty(layer.id, 'fill-color', '#8fc3cf');
  }
}

/** Vector map from OpenFreeMap: no API key needed, the map credits must stay available. */
export default function EthnoMap({
  points,
  center,
  zoom,
  lang,
  className = '',
  selectedId,
  onSelect,
  pitch = 0,
  scrollZoom = true,
  popup,
}: EthnoMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<BaseMap | null>(null);
  const pinsRef = useRef<Map<string, HTMLButtonElement>>(new Map());
  const popupRef = useRef<Popup | null>(null);
  const langRef = useRef(lang);
  const onSelectRef = useRef(onSelect);
  const lastSelectedRef = useRef(selectedId);
  const [loading, setLoading] = useState(true);
  onSelectRef.current = onSelect;

  useEffect(() => {
    if (!containerRef.current) return;
    let map: BaseMap;
    try {
      map = new BaseMap({
        container: containerRef.current,
        center: toLngLat(center),
        zoom,
        pitch,
        minZoom: 4,
        maxZoom: 18,
        scrollZoom,
        attributionControl: {compact: true},
      });
    } catch (error) {
      console.error('Map is unavailable (WebGL is required):', error);
      setLoading(false);
      return;
    }
    mapRef.current = map;
    map.addControl(new NavigationControl({visualizePitch: true}), 'top-left');
    map.on('style.load', () => applyStyle(map, langRef.current));
    // Map credits are required: show them first, then fold them into the "i" button
    let creditsTimer = 0;
    map.once('idle', () => {
      setLoading(false);
      creditsTimer = window.setTimeout(() => {
        const credits = map.getContainer().querySelector('.maplibregl-ctrl-attrib');
        credits?.classList.remove('maplibregl-compact-show');
        credits?.removeAttribute('open');
      }, 5000);
    });
    map.setStyle('https://tiles.openfreemap.org/styles/liberty', {
      // Drop the shaded relief images: they are slow to load and barely visible
      transformStyle: (_previous, next) => {
        const {ne2_shaded: _relief, ...sources} = next.sources;
        return {
          ...next,
          sources,
          layers: next.layers.filter((layer) => !('source' in layer) || layer.source !== 'ne2_shaded'),
        };
      },
    });

    points.forEach((point) => {
      // MapLibre positions the outer element with a transform, so the pin scales inside it
      const wrapper = document.createElement('div');
      const pin = document.createElement('button');
      pin.type = 'button';
      pin.className = 'asyl-map-pin';
      pin.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${popup ? OFFICE_ICON : MOUNTAIN_ICON}</svg>`;
      pin.addEventListener('click', () => onSelectRef.current?.(point.id));
      wrapper.appendChild(pin);
      new Marker({element: wrapper}).setLngLat(toLngLat(point.coords)).addTo(map);
      pinsRef.current.set(point.id, pin);
    });

    if (popup) {
      popupRef.current = new Popup({closeButton: false, closeOnClick: false, offset: 22})
        .setLngLat(toLngLat(points[0].coords))
        .addTo(map);
    }

    return () => {
      window.clearTimeout(creditsTimer);
      map.remove();
      mapRef.current = null;
      popupRef.current = null;
      pinsRef.current.clear();
    };
    // The map is created once; later changes are applied by the effects below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    langRef.current = lang;
    if (mapRef.current?.isStyleLoaded()) applyStyle(mapRef.current, lang);
  }, [lang]);

  useEffect(() => {
    points.forEach((point) => {
      const pin = pinsRef.current.get(point.id);
      if (!pin) return;
      pin.classList.toggle('active', Boolean(popup) || point.id === selectedId);
      pin.title = point.label;
      pin.setAttribute('aria-label', point.label);
    });
    if (popup && popupRef.current) {
      const box = document.createElement('div');
      const title = document.createElement('strong');
      title.textContent = popup.title;
      const text = document.createElement('span');
      text.textContent = popup.text;
      box.append(title, text);
      popupRef.current.setDOMContent(box);
    }
  }, [points, selectedId, popup]);

  useEffect(() => {
    if (selectedId === lastSelectedRef.current) return;
    lastSelectedRef.current = selectedId;
    const point = points.find((p) => p.id === selectedId);
    const map = mapRef.current;
    if (point && map) {
      map.flyTo({center: toLngLat(point.coords), zoom: Math.max(map.getZoom(), 8), duration: 1200});
    }
  }, [points, selectedId]);

  return (
    <div className={className}>
      <div ref={containerRef} className="!absolute inset-0" />
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <Loader2 className="w-8 h-8 animate-spin text-ethno-crimson" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}
