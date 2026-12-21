import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from '@tanstack/react-router';
import type { MapSpot } from '@/lib/region-map-data';

declare global {
  interface Window { google?: any; __initRegionMaps?: () => void; gm_authFailure?: () => void }
}
let mapsLoaderPromise: Promise<void> | null = null;
function loadMapsApi(): Promise<void> {
  if (mapsLoaderPromise) return mapsLoaderPromise;
  mapsLoaderPromise = new Promise((resolve, reject) => {
    if (window.google?.maps?.Map) { resolve(); return; }
    const key = import.meta.env['VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY'];
    const channel = import.meta.env['VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_TRACKING_ID'];
    if (!key) { reject(new Error('Map configuration unavailable')); return; }
    const timeout = window.setTimeout(() => reject(new Error('Map loading timed out')), 15000);
    window.__initRegionMaps = () => { window.clearTimeout(timeout); resolve(); };
    window.gm_authFailure = () => { window.clearTimeout(timeout); reject(new Error('Map authorization failed')); };
    const script = document.createElement('script');
    const query = new URLSearchParams({ key, loading: 'async', callback: '__initRegionMaps', language: 'en', region: 'UG', ...(channel ? { channel } : {}) });
    script.src = `https://maps.googleapis.com/maps/api/js?${query}`;
    script.async = true;
    script.onerror = () => { window.clearTimeout(timeout); reject(new Error('Map could not load')); };
    document.head.appendChild(script);
  });
  return mapsLoaderPromise;
}

function DestinationDetails({ spot }: { spot: MapSpot }) {
  return <div className="text-charcoal">
    <h3 className="font-display text-xl">{spot.name}</h3>
    <p className="mt-2 text-sm text-charcoal/70">{spot.blurb}</p>
    <p className="mt-2 text-xs text-charcoal/60">{spot.locationNote}</p>
    <Link to={spot.to} className="mt-3 inline-block font-medium text-forest underline">Explore {spot.name}</Link>
    <h4 className="mt-4 font-semibold">Journeys visiting here</h4>
    {spot.journeys.length ? <ul className="mt-2 space-y-2">{spot.journeys.map((j) => <li key={j.slug}><Link to="/journeys/$slug" params={{ slug: j.slug }} className="text-sm text-forest underline">{j.title}</Link></li>)}</ul> : <p className="mt-1 text-sm text-charcoal/60">No published journey currently lists this destination.</p>}
    <h4 className="mt-4 font-semibold">Experiences here</h4>
    {spot.experiences.length ? <ul className="mt-2 space-y-2">{spot.experiences.map((e) => <li key={e.slug}><Link to="/experiences/$slug" params={{ slug: e.slug }} className="text-sm text-forest underline">{e.title}</Link></li>)}</ul> : <p className="mt-1 text-sm text-charcoal/60">No published experience currently lists this destination.</p>}
    <Link to="/build-my-safari" className="mt-4 inline-block text-sm text-forest underline">Plan a custom visit</Link>
  </div>;
}

export function RegionMap({ spots, regionName }: { spots: MapSpot[]; regionName: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const openSpotRef = useRef<((spot: MapSpot) => void) | null>(null);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState<MapSpot | null>(null);
  const [popupHost, setPopupHost] = useState<HTMLElement | null>(null);

  useEffect(() => {
    let cancelled = false;
    let cleanup = () => {};
    loadMapsApi().then(() => {
      if (cancelled || !containerRef.current || !window.google?.maps?.Map || !spots.length) return;
      const g = window.google.maps;
      const map = new g.Map(containerRef.current, {
        clickableIcons: false, mapTypeControl: false, streetViewControl: false,
        fullscreenControl: true, zoomControl: true, gestureHandling: 'cooperative', maxZoom: 14,
      });
      const bounds = new g.LatLngBounds();
      spots.forEach((s) => bounds.extend({ lat: s.lat, lng: s.lng }));
      if (spots.length === 1) { map.setCenter({ lat: spots[0].lat, lng: spots[0].lng }); map.setZoom(10); }
      else map.fitBounds(bounds, 48);
      const host = document.createElement('div');
      host.className = 'max-h-[340px] max-w-[280px] overflow-y-auto p-2';
      const infoWindow = new g.InfoWindow({ content: host });
      const markers = spots.map((s) => new g.Marker({ position: { lat: s.lat, lng: s.lng }, map, title: s.name }));
      const open = (spot: MapSpot) => {
        setSelected(spot); setPopupHost(host);
        infoWindow.open({ map, anchor: markers[spots.indexOf(spot)] });
      };
      const listeners = markers.map((marker, i) => marker.addListener('click', () => open(spots[i])));
      listeners.push(infoWindow.addListener('closeclick', () => setPopupHost(null)));
      openSpotRef.current = open;
      setReady(true);
      cleanup = () => {
        openSpotRef.current = null;
        listeners.forEach((listener) => listener.remove());
        infoWindow.close(); markers.forEach((marker) => marker.setMap(null));
        g.event.clearInstanceListeners(map);
      };
    }).catch(() => { if (!cancelled) setFailed(true); });
    return () => { cancelled = true; cleanup(); };
  }, [spots]);

  return <div>
    <div className="relative overflow-hidden rounded-3xl bg-charcoal/5">
      <div ref={containerRef} className="h-[380px] w-full md:h-[520px]" aria-label={`Map of destinations in ${regionName}`} />
      {!ready && <div className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-charcoal/70" role="status">
        {failed ? "The map couldn't load. Select a destination below to explore its journeys and experiences." : 'Loading destination map…'}
      </div>}
    </div>
    <p className="mt-4 text-sm text-charcoal/65">Select a pin or choose a destination below. Pins show geographic reference points, not exact meeting places.</p>
    <div className="mt-4 flex flex-wrap gap-2" aria-label="Choose a mapped destination">
      {spots.map((spot) => <button key={spot.name} type="button" aria-pressed={selected?.name === spot.name} onClick={() => { setSelected(spot); openSpotRef.current?.(spot); }} className="rounded-full border border-charcoal/20 px-4 py-3 text-sm text-forest transition-colors hover:border-forest aria-pressed:bg-forest aria-pressed:text-ivory">{spot.name}</button>)}
    </div>
    {selected && <section aria-label="Selected destination" className="mt-6 rounded-2xl border border-charcoal/15 bg-ivory p-6"><DestinationDetails spot={selected} /></section>}
    {selected && popupHost && createPortal(<DestinationDetails spot={selected} />, popupHost)}
    <p className="mt-4 text-xs text-charcoal/60">Google Maps: <a href="https://maps.google.com/help/terms_maps/" className="underline" target="_blank" rel="noreferrer">Terms</a> · <a href="https://policies.google.com/privacy" className="underline" target="_blank" rel="noreferrer">Privacy</a></p>
  </div>;
}
