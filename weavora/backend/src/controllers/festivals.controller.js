import { FESTIVAL_SEASONS, TRADITIONAL_FESTIVALS } from '../data/festivals.data.js';

/**
 * Returns traditional festivals with celebration, customs, and historical significance.
 */
export function listFestivals(req, res) {
  const season = String(req.query?.season || 'All').trim();
  const query = String(req.query?.q || '').trim().toLowerCase();

  const festivals = TRADITIONAL_FESTIVALS.filter((item) => {
    const matchesSeason = season === 'All' || item.season === season;
    const matchesQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.region.toLowerCase().includes(query) ||
      item.celebration.toLowerCase().includes(query) ||
      item.customs.toLowerCase().includes(query) ||
      item.historicalSignificance.toLowerCase().includes(query);
    return matchesSeason && matchesQuery;
  });

  return res.json({
    seasons: FESTIVAL_SEASONS,
    festivals,
  });
}
