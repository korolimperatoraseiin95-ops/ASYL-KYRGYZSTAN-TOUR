import {lazy, Suspense, useMemo, useState} from 'react';
import {ArrowRight, MapPin} from 'lucide-react';
import {useApp} from '../context/AppContext';
import {DESTINATIONS} from '../data/destinations';
import {UI} from '../data/translations';
import {SafeImage} from '../components/SafeImage';
import type {Destination} from '../types';

// The map library is large, so it loads only with the pages that show a map
const EthnoMap = lazy(() => import('../components/EthnoMap'));

export function MapPage() {
  const {lang, navigate} = useApp();
  const [selected, setSelected] = useState<Destination>(DESTINATIONS[0]);
  const points = useMemo(
    () => DESTINATIONS.map((dest) => ({id: dest.id, coords: dest.coords, label: dest.name[lang]})),
    [lang],
  );

  const selectById = (id: string) => {
    const dest = DESTINATIONS.find((d) => d.id === id);
    if (dest) setSelected(dest);
  };

  return (
    <div className="pt-24 pb-20 ethno-felt-light min-h-screen">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="pb-8 border-b border-earth-900/10">
          <h1 className="ethno-title font-display text-4xl sm:text-5xl font-semibold text-earth-900">
            {UI.map.title[lang]}
          </h1>
          <p className="mt-2.5 text-base text-earth-800/75 max-w-2xl">
            {UI.map.subtitle[lang]}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive map */}
          <div className="lg:col-span-8 relative rounded-lg overflow-hidden border border-earth-900/12 min-h-[430px] lg:min-h-[540px] bg-felt-warm">
            <Suspense fallback={null}>
              <EthnoMap
                points={points}
                center={[41.45, 74.7]}
                zoom={5.9}
                lang={lang}
                selectedId={selected.id}
                onSelect={selectById}
                className="absolute inset-0"
              />
            </Suspense>
          </div>

          {/* Compact Selected Destination Card + Quick List */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <div className="rounded-lg border border-earth-900/12 overflow-hidden bg-white shadow-sm">
              <div className="aspect-[16/10] overflow-hidden bg-felt-wool">
                <SafeImage
                  src={selected.image}
                  alt={selected.name[lang]}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <p className="text-xs text-earth-800/60 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-gold-600 shrink-0" />
                  <span>{selected.regionLabel[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{selected.altitude}</span>
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-semibold text-earth-900">
                  {selected.name[lang]}
                </h2>
                <p className="mt-2 text-sm text-earth-800/75 leading-relaxed">
                  {selected.shortDescription[lang]}
                </p>
                <button
                  onClick={() => navigate('tours', {destination: selected.id})}
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-ethno-crimson text-white text-sm font-semibold hover:bg-ethno-wine transition-colors cursor-pointer"
                >
                  <span>{UI.map.viewTours[lang]}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>
            </div>

            <div className="border border-earth-900/10 rounded-lg bg-felt-wool p-4">
              <p className="text-xs font-semibold text-earth-800/65 mb-3">
                {UI.map.allLocations[lang]}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-1.5">
                {DESTINATIONS.map((dest) => {
                  const active = dest.id === selected.id;
                  return (
                    <button
                      key={dest.id}
                      onClick={() => setSelected(dest)}
                      className={`px-3 py-2 rounded-md text-start text-xs font-medium truncate cursor-pointer transition-colors ${
                        active
                          ? 'bg-earth-900 text-white'
                          : 'bg-white text-earth-800 hover:bg-felt-warm border border-earth-900/8'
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
