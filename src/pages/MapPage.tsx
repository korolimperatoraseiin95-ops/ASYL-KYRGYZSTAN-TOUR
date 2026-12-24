import {useEffect, useRef, useState} from 'react';
import L from 'leaflet';
import {ArrowRight, MapPin} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {DESTINATIONS} from '../data/destinations';
import {UI} from '../data/translations';
import {SafeImage} from '../components/SafeImage';
import type {Destination} from '../types';

export function MapPage() {
  const {lang, navigate} = useApp();
  const [selected, setSelected] = useState<Destination>(DESTINATIONS[0]);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [41.75, 74.9],
      zoom: 7,
      minZoom: 6,
      maxZoom: 13,
      scrollWheelZoom: true,
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      subdomains: 'abcd',
      maxZoom: 18,
    }).addTo(map);

    mapInstanceRef.current = map;

    DESTINATIONS.forEach((dest) => {
      const icon = L.divIcon({
        className: 'asyl-custom-marker',
        html: `<div class="asyl-map-pin ${dest.id === selected.id ? 'active' : ''}" data-dest="${dest.id}" title="${dest.name[lang]}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>
        </div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });

      const marker = L.marker(dest.coords, {icon}).addTo(map);
      marker.on('click', () => {
        setSelected(dest);
        map.panTo(dest.coords, {animate: true, duration: 0.45});
      });
      markersRef.current.set(dest.id, marker);
    });

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      markersRef.current.clear();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    markersRef.current.forEach((marker, id) => {
      const dest = DESTINATIONS.find((d) => d.id === id);
      if (!dest) return;
      const isActive = id === selected.id;
      const icon = L.divIcon({
        className: 'asyl-custom-marker',
        html: `<div class="asyl-map-pin ${isActive ? 'active' : ''}" title="${dest.name[lang]}">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>
        </div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });
      marker.setIcon(icon);
    });
  }, [selected, lang]);

  const handleSelectFromList = (dest: Destination) => {
    setSelected(dest);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView(dest.coords, 8, {animate: true});
    }
  };

  return (
    <div className="pt-24 pb-20 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="pb-8 border-b border-navy-900/10">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-navy-900">
            {UI.map.title[lang]}
          </h1>
          <p className="mt-2.5 text-base text-navy-800/75 max-w-2xl">
            {UI.map.subtitle[lang]}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Real Leaflet Map */}
          <div className="lg:col-span-8 relative rounded-lg overflow-hidden border border-navy-900/12 min-h-[430px] lg:min-h-[540px] bg-sky-soft">
            <div ref={mapContainerRef} className="w-full h-full min-h-[430px] lg:min-h-[540px]" />
          </div>

          {/* Compact Selected Destination Card + Quick List */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <div className="rounded-lg border border-navy-900/12 overflow-hidden bg-white shadow-sm">
              <div className="aspect-[16/10] overflow-hidden bg-sky-mist">
                <SafeImage
                  src={selected.image}
                  alt={selected.name[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <p className="text-xs text-navy-800/60 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                  <span>{selected.regionLabel[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{selected.altitude}</span>
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-semibold text-navy-900">
                  {selected.name[lang]}
                </h2>
                <p className="mt-2 text-sm text-navy-800/75 leading-relaxed">
                  {selected.shortDescription[lang]}
                </p>
                <button
                  onClick={() => navigate('tours', {destination: selected.id})}
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-navy-900 text-white text-sm font-semibold hover:bg-navy-800 transition-colors cursor-pointer"
                >
                  <span>{UI.map.viewTours[lang]}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>
            </div>

            <div className="border border-navy-900/10 rounded-lg bg-sky-mist p-4">
              <p className="text-xs font-semibold text-navy-800/65 mb-3">
                {UI.map.allLocations[lang]}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-1.5">
                {DESTINATIONS.map((dest) => {
                  const active = dest.id === selected.id;
                  return (
                    <button
                      key={dest.id}
                      onClick={() => handleSelectFromList(dest)}
                      className={`px-3 py-2 rounded-md text-start text-xs font-medium truncate cursor-pointer transition-colors ${
                        active
                          ? 'bg-navy-900 text-white'
                          : 'bg-white text-navy-800 hover:bg-sky-soft border border-navy-900/8'
                      }`}
                    >
                      {dest.name[lang]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
