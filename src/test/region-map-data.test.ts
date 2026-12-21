import { describe, it, expect } from 'vitest';
import { buildRegionMapSpots, DESTINATION_LOCATIONS } from '../lib/region-map-data';

const bwindi = { name: 'Bwindi', to: '/destinations/bwindi-impenetrable', blurb: 'Forest' };
const kidepo = { name: 'Kidepo', to: '/destinations/kidepo-valley', blurb: 'Savanna' };
describe('Region destination maps', () => {
  it('uses real, sourced coordinates rather than a shared regional centre', () => {
    const spots = buildRegionMapSpots('western-uganda', [bwindi, kidepo], [], []);
    expect(spots.map(({ lat, lng }) => [lat, lng])).toEqual([[-1.08056, 29.66139], [3.9, 33.85]]);
    for (const location of Object.values(DESTINATION_LOCATIONS)) {
      expect(location.lat).toBeGreaterThan(-1.5); expect(location.lat).toBeLessThan(4.3);
      expect(location.lng).toBeGreaterThan(29); expect(location.lng).toBeLessThan(35.1);
      expect(location.source).toMatch(/^https:\/\//);
    }
  });
  it('links gorilla trekking aliases to Bwindi without leaking Kidepo-only journeys', () => {
    const trips = [
      { slug: 'gorilla-escape', title: 'Gorilla Escape', destinations: [{ to: '/destinations/gorilla-trekking' }] },
      { slug: 'north', title: 'North', destinations: [{ to: kidepo.to }] },
    ];
    const spots = buildRegionMapSpots('western-uganda', [bwindi, kidepo], trips, []);
    expect(spots[0].journeys.map((j) => j.slug)).toEqual(['gorilla-escape']);
    expect(spots[1].journeys.map((j) => j.slug)).toEqual(['north']);
  });
  it('includes destinations recorded in an itinerary and destination-specific experiences', () => {
    const trips = [{ slug: 'ultimate', title: 'Ultimate', destinations: [], itinerary: [{ title: 'Kidepo Valley', copy: 'A game drive.' }] }];
    const activities = [
      { slug: 'wildlife', title: 'Wildlife', destinations: [{ to: kidepo.to }] },
      { slug: 'primates', title: 'Primates', destinations: [{ to: '/destinations/gorilla-trekking' }] },
    ];
    const [spot] = buildRegionMapSpots('karamoja', [kidepo], trips, activities);
    expect(spot.journeys.map((j) => j.slug)).toEqual(['ultimate']);
    expect(spot.experiences.map((e) => e.slug)).toEqual(['wildlife']);
  });
  it('does not invent locations for general guides and preserves empty catalog results', () => {
    const spots = buildRegionMapSpots('karamoja', [kidepo, { name: 'Responsible travel', to: '/responsible-tourism', blurb: 'Guide' }], [], []);
    expect(spots).toHaveLength(1); expect(spots[0].journeys).toEqual([]); expect(spots[0].experiences).toEqual([]);
  });
  it('reflects the supplied published catalog after edits, without static trip mappings', () => {
    const trips = [{ slug: 'new-trip', title: 'Updated name', destinations: [{ to: kidepo.to }] }];
    expect(buildRegionMapSpots('karamoja', [kidepo], trips, [])[0].journeys).toEqual([{ slug: 'new-trip', title: 'Updated name' }]);
    expect(buildRegionMapSpots('karamoja', [kidepo], [], [])[0].journeys).toEqual([]);
  });
});
