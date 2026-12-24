import L from 'leaflet';

/** Base map shared by all maps. OpenStreetMap needs no API key but requires the attribution link. */
export function addBaseTiles(map: L.Map): void {
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
    maxZoom: 19,
  }).addTo(map);

  // The container can grow after init (grid stretch, late images); reload tiles to fill it.
  const observer = new ResizeObserver(() => map.invalidateSize());
  observer.observe(map.getContainer());
  map.on('unload', () => observer.disconnect());
}
