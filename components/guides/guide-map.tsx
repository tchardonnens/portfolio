import { useEffect, useRef } from 'react';
import type { Map as LeafletMap, Marker } from 'leaflet';
import type { Place } from '../../lib/guides';
import MapboxGuideMap from './guide-map-mapbox';

export type MapPlace = Place & { n: number };

type Props = {
  places: MapPlace[];
  /** Name of the place being hovered or picked in the list. */
  active: string | null;
  onSelect: (name: string) => void;
  /** Builds a pin's HTML, so each city draws its own. */
  pin: (place: MapPlace, active: boolean) => string;
  /** Fallback raster tiles, used when no Mapbox token is set. */
  tiles?: string;
  /** Mapbox style URL, used when NEXT_PUBLIC_MAPBOX_TOKEN is set. */
  mapboxStyle?: string;
  className?: string;
};

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

/** Mapbox when a token is configured, otherwise Leaflet on CARTO tiles. */
export default function GuideMap({
  mapboxStyle = 'mapbox://styles/mapbox/streets-v12',
  tiles,
  ...rest
}: Props) {
  if (MAPBOX_TOKEN) {
    return <MapboxGuideMap token={MAPBOX_TOKEN} style={mapboxStyle} {...rest} />;
  }
  return <LeafletGuideMap tiles={tiles} {...rest} />;
}

// CARTO's light basemaps: calm enough to let the pins carry the colour.
const DEFAULT_TILES = 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
const ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>';

/**
 * A Leaflet map of the guide's places. Leaflet touches `window`, so it is
 * loaded on the client only, inside the effect.
 */
function LeafletGuideMap({
  places,
  active,
  onSelect,
  pin,
  tiles = DEFAULT_TILES,
  className = '',
}: Props) {
  const container = useRef<HTMLDivElement>(null);
  const map = useRef<LeafletMap | null>(null);
  const markers = useRef(new Map<string, Marker>());
  const leaflet = useRef<typeof import('leaflet') | null>(null);
  // Keep the latest callbacks without rebuilding the map.
  const latest = useRef({ onSelect, pin, places, active });
  latest.current = { onSelect, pin, places, active };

  // Create the map once.
  useEffect(() => {
    let cancelled = false;
    import('leaflet').then((L) => {
      if (cancelled || !container.current || map.current) return;
      leaflet.current = L;
      map.current = L.map(container.current, {
        zoomControl: true,
        scrollWheelZoom: false,
        attributionControl: true,
      });
      L.tileLayer(tiles, { attribution: ATTRIBUTION, subdomains: 'abcd', maxZoom: 19 }).addTo(
        map.current
      );
      // Scroll-zoom only once the map has been clicked, so the page scrolls freely.
      map.current.on('click', () => map.current?.scrollWheelZoom.enable());
      map.current.on('mouseout', () => map.current?.scrollWheelZoom.disable());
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

  const drawMarkers = () => {
    const L = leaflet.current;
    if (!L || !map.current) return;
    markers.current.forEach((marker) => marker.remove());
    markers.current.clear();
    const { places, active } = latest.current;
    for (const place of places) {
      const marker = L.marker([place.lat, place.lng], {
        icon: L.divIcon({
          className: 'guide-pin',
          html: latest.current.pin(place, place.name === active),
          iconSize: [30, 30],
          iconAnchor: [15, 15],
        }),
        title: place.name,
        riseOnHover: true,
      })
        .on('click', () => latest.current.onSelect(place.name))
        .addTo(map.current);
      markers.current.set(place.name, marker);
    }
    if (places.length) {
      const bounds = L.latLngBounds(places.map((place) => [place.lat, place.lng]));
      map.current.fitBounds(bounds, { padding: [36, 36], maxZoom: 16 });
    }
  };

  // Redraw when the filtered list changes.
  useEffect(() => {
    drawMarkers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [places.map((place) => place.name).join('|')]);

  // Highlight the active pin, and bring it into view.
  useEffect(() => {
    const L = leaflet.current;
    if (!L) return;
    for (const place of places) {
      const marker = markers.current.get(place.name);
      if (!marker) continue;
      const isActive = place.name === active;
      marker.setIcon(
        L.divIcon({
          className: 'guide-pin',
          html: latest.current.pin(place, isActive),
          iconSize: [30, 30],
          iconAnchor: [15, 15],
        })
      );
      marker.setZIndexOffset(isActive ? 1000 : 0);
      if (isActive && map.current && !map.current.getBounds().contains(marker.getLatLng())) {
        map.current.panTo(marker.getLatLng());
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  return <div ref={container} className={className} />;
}
