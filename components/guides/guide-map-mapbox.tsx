import { useEffect, useRef } from 'react';
import type { Map as MapboxMap, Marker } from 'mapbox-gl';
import type { MapPlace } from './guide-map';

type Props = {
  token: string;
  style: string;
  places: MapPlace[];
  active: string | null;
  onSelect: (name: string) => void;
  pin: (place: MapPlace, active: boolean) => string;
  className?: string;
};

/**
 * The guide map drawn with Mapbox GL. mapbox-gl needs `window`, so it is
 * loaded on the client only, inside the effect.
 */
export default function MapboxGuideMap({
  token,
  style,
  places,
  active,
  onSelect,
  pin,
  className = '',
}: Props) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<MapboxMap | null>(null);
  const markers = useRef(new Map<string, { marker: Marker; el: HTMLDivElement }>());
  const gl = useRef<typeof import('mapbox-gl').default | null>(null);
  const latest = useRef({ onSelect, pin, places, active });
  latest.current = { onSelect, pin, places, active };

  const drawMarkers = () => {
    const mapboxgl = gl.current;
    if (!mapboxgl || !map.current) return;
    markers.current.forEach(({ marker }) => marker.remove());
    markers.current.clear();
    const { places, active } = latest.current;
    for (const place of places) {
      const el = document.createElement('div');
      el.className = 'guide-pin';
      el.style.cursor = 'pointer';
      el.title = place.name;
      el.innerHTML = latest.current.pin(place, place.name === active);
      el.addEventListener('click', (event) => {
        event.stopPropagation();
        latest.current.onSelect(place.name);
      });
      const marker = new mapboxgl.Marker({ element: el })
        .setLngLat([place.lng, place.lat])
        .addTo(map.current);
      markers.current.set(place.name, { marker, el });
    }
    if (places.length) {
      const bounds = new mapboxgl.LngLatBounds();
      places.forEach((place) => bounds.extend([place.lng, place.lat]));
      map.current.fitBounds(bounds, { padding: 48, maxZoom: 15, duration: 0 });
    }
  };

  // Create the map once.
  useEffect(() => {
    let cancelled = false;
    import('mapbox-gl').then(({ default: mapboxgl }) => {
      if (cancelled || !container.current || map.current) return;
      gl.current = mapboxgl;
      mapboxgl.accessToken = token;
      const { places } = latest.current;
      map.current = new mapboxgl.Map({
        container: container.current,
        style,
        center: places.length ? [places[0].lng, places[0].lat] : [114.17, 22.3],
        zoom: 11,
        cooperativeGestures: true, // two fingers / ctrl+scroll, so the page still scrolls
        attributionControl: true,
      });
      map.current.addControl(new mapboxgl.NavigationControl({ showCompass: false }), 'top-left');
      drawMarkers();
    });
    return () => {
      cancelled = true;
      map.current?.remove();
      map.current = null;
      markers.current.clear();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Redraw when the filtered list changes.
  useEffect(() => {
    drawMarkers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [places.map((place) => place.name).join('|')]);

  // Highlight the active pin, and bring it into view.
  useEffect(() => {
    for (const place of places) {
      const entry = markers.current.get(place.name);
      if (!entry) continue;
      const isActive = place.name === active;
      entry.el.innerHTML = latest.current.pin(place, isActive);
      entry.el.style.zIndex = isActive ? '10' : '';
      if (isActive && map.current && !map.current.getBounds()?.contains([place.lng, place.lat])) {
        map.current.easeTo({ center: [place.lng, place.lat] });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  return <div ref={container} className={className} />;
}
