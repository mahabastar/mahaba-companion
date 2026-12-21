export type MapLink = { title: string; slug: string };
export type MapSpot = {
  name: string; to: string; blurb: string; lat: number; lng: number;
  locationNote: string; journeys: MapLink[]; experiences: MapLink[];
};
type CatalogItem = {
  slug: string; title: string; destinations: { to: string }[];
  itinerary?: { title: string; copy: string; destination?: { to: string } }[];
};
type Location = { lat: number; lng: number; source: string; note?: string; paths?: string[]; terms?: string[] };

// Sourced geographic reference points, not lodge locations or navigation instructions.
// Coordinates are persisted here; no geocoding runs on page views.
export const DESTINATION_LOCATIONS: Record<string, Location> = {
  '/destinations/bwindi-impenetrable': { lat: -1.08056, lng: 29.66139, source: 'https://www.geonames.org/6940507/bwindi-impenetrable-national-park.html', paths: ['/destinations/gorilla-trekking'], terms: ['bwindi'] },
  '/destinations/mgahinga-gorilla': { lat: -1.37, lng: 29.64, source: 'https://www.keybiodiversityareas.org/en/site/factsheet/7041', terms: ['mgahinga'] },
  '/destinations/chimpanzee-trekking': { lat: 0.5, lng: 30.4, source: 'https://en.wikipedia.org/wiki/Kibale_National_Park', paths: ['/destinations/kibale-forest'], terms: ['kibale'] },
  '/destinations/queen-elizabeth-national-park': { lat: -0.21, lng: 30, source: 'https://www.unesco.org/en/mab/queen-elizabeth', terms: ['queen elizabeth'] },
  '/destinations/tree-climbing-lions': { lat: -0.72556, lng: 29.63111, source: 'https://en.wikipedia.org/wiki/Ishasha,_Uganda', note: 'Ishasha area reference point; wildlife sightings vary.', terms: ['ishasha'] },
  '/destinations/rwenzori-mountains': { lat: 0.4, lng: 29.95, source: 'https://en.wikipedia.org/wiki/Rwenzori_Mountains_National_Park', terms: ['rwenzori'] },
  '/destinations/crater-lakes': { lat: 0.51679, lng: 30.30297, source: 'https://www.geonames.org/10375719', note: 'Lake Nkuruba represents the Fort Portal crater lakes area.', terms: ['crater', 'fort portal'] },
  '/destinations/semuliki': { lat: 0.833389, lng: 30.043389, source: 'https://www.wikidata.org/wiki/Q1429741', terms: ['semuliki', 'semliki'] },
  '/destinations/lake-bunyonyi': { lat: -1.283, lng: 29.917, source: 'https://en.wikipedia.org/wiki/Lake_Bunyonyi', terms: ['bunyonyi'] },
  '/destinations/lake-mburo': { lat: -0.62778, lng: 30.96667, source: 'https://en.wikipedia.org/wiki/Lake_Mburo_National_Park', terms: ['mburo'] },
  '/destinations/entebbe': { lat: 0.05, lng: 32.46, source: 'https://en.wikivoyage.org/wiki/Uganda', terms: ['entebbe'] },
  '/destinations/ziwa-rhino-sanctuary': { lat: 1.48556, lng: 32.09528, source: 'https://en.wikipedia.org/wiki/Ziwa_Rhino_Sanctuary', terms: ['ziwa'] },
  '/bird-guide': { lat: 0.083, lng: 32.333, source: 'https://en.wikipedia.org/wiki/Mabamba_Bay', note: 'Mabamba Bay wetland reference point.', paths: ['/travel-journal/chasing-the-shoebill'], terms: ['mabamba'] },
  '/destinations/jinja-source-of-the-nile': { lat: 0.417, lng: 33.195, source: 'https://distinction.fyi/e/Q116153684', terms: ['jinja', 'source of the nile'] },
  '/destinations/sipi-falls': { lat: 1.33439, lng: 34.38998, source: 'https://en.wikipedia.org/wiki/Sipi_Falls', terms: ['sipi'] },
  '/destinations/mount-elgon': { lat: 1.13778, lng: 34.56028, source: 'https://en.wikipedia.org/wiki/Mount_Elgon', terms: ['elgon'] },
  '/coffee-tea-guide': { lat: 1.33439, lng: 34.38998, source: 'https://en.wikipedia.org/wiki/Sipi_Falls', note: 'Sipi represents the Elgon coffee-growing slopes, not a particular farm.', terms: ['sipi', 'elgon'] },
  '/destinations/murchison-falls': { lat: 2.27833, lng: 31.68556, source: 'https://en.wikipedia.org/wiki/Murchison_Falls', terms: ['murchison'] },
  '/destinations/kidepo-valley': { lat: 3.9, lng: 33.85, source: 'https://en.wikipedia.org/wiki/Kidepo_Valley_National_Park', terms: ['kidepo'] },
  '/mountains': { lat: 2.525, lng: 34.7725, source: 'https://en.wikipedia.org/wiki/Mount_Moroto', note: 'Mount Moroto reference point.', terms: ['moroto'] },
};
const CULTURE_LOCATIONS: Record<string, Location> = {
  'central-uganda': { lat: 0.313611, lng: 32.581111, source: 'https://en.wikivoyage.org/wiki/Uganda', note: 'Kampala represents central Uganda cultural visits; venues are arranged individually.', terms: ['kampala'] },
  karamoja: { lat: 2.525, lng: 34.7725, source: 'https://en.wikipedia.org/wiki/Mount_Moroto', note: 'Moroto area reference point; community visits are arranged with local hosts.', terms: ['moroto', 'karamojong', 'karamoja'] },
};

function related(items: CatalogItem[], to: string, location: Location): MapLink[] {
  const paths = new Set([to, ...(location.paths ?? [])]);
  return items.filter((item) => {
    if (item.destinations.some((d) => paths.has(d.to))) return true;
    return (item.itinerary ?? []).some((day) =>
      (day.destination && paths.has(day.destination.to)) ||
      (location.terms ?? []).some((term) => `${day.title} ${day.copy}`.toLowerCase().includes(term)),
    );
  }).map(({ slug, title }) => ({ slug, title }));
}

export function buildRegionMapSpots(
  region: string,
  spots: { name: string; to: string; blurb: string }[],
  journeys: CatalogItem[],
  experiences: CatalogItem[],
): MapSpot[] {
  return spots.flatMap((spot) => {
    const location = spot.to === '/cultural-heritage' ? CULTURE_LOCATIONS[region] : DESTINATION_LOCATIONS[spot.to];
    // General guides do not have a single physical location; leave their cards intact.
    if (!location) return [];
    return [{ ...spot, lat: location.lat, lng: location.lng,
      locationNote: location.note ?? 'Geographic reference point; exact visit locations depend on your itinerary.',
      journeys: related(journeys, spot.to, location),
      experiences: related(experiences, spot.to, location),
    }];
  });
}
