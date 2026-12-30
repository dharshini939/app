import { ARTS_DISCIPLINES, TRADITIONAL_ARTS_CRAFTS } from '../data/arts.data.js';

/**
 * Returns traditional arts & crafts across pottery, weaving, painting, handicrafts, and metalwork.
 */
export function listArtsAndCrafts(req, res) {
  const discipline = String(req.query?.discipline || 'All').trim();
  const query = String(req.query?.q || '').trim().toLowerCase();

  const items = TRADITIONAL_ARTS_CRAFTS.filter((item) => {
    const matchesDiscipline = discipline === 'All' || item.discipline === discipline;
    const matchesQuery =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.region.toLowerCase().includes(query) ||
      item.materials.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.technique.toLowerCase().includes(query) ||
      item.culturalHeritage.toLowerCase().includes(query);
    return matchesDiscipline && matchesQuery;
  });

  return res.json({
    disciplines: ARTS_DISCIPLINES,
    items,
  });
}
