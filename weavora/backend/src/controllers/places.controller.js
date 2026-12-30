import { HISTORICAL_PLACES, PLACE_TYPES } from '../data/places.data.js';

/**
 * Returns historical monuments, heritage buildings, temples, and cultural locations.
 */
export function listHistoricalPlaces(req, res) {
  const placeType = String(req.query?.type || 'All').trim();
  const query = String(req.query?.q || '').trim().toLowerCase();

  const places = HISTORICAL_PLACES.filter((item) => {
    const matchesType = placeType === 'All' || item.placeType === placeType;
    const matchesQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.location.toLowerCase().includes(query) ||
      item.eraBuilt.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.architecturalHighlights.toLowerCase().includes(query) ||
      item.culturalSignificance.toLowerCase().includes(query);
    return matchesType && matchesQuery;
  });

  return res.json({
    placeTypes: PLACE_TYPES,
    places,
  });
}
