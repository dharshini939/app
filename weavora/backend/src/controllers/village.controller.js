import { VILLAGE_PILLARS, VILLAGE_TRADITIONS } from '../data/village.data.js';

/**
 * Returns village traditions, rural lifestyle, traditional occupations, and cultural practices.
 */
export function listVillageTraditions(req, res) {
  const pillar = String(req.query?.pillar || 'All').trim();
  const query = String(req.query?.q || '').trim().toLowerCase();

  const entries = VILLAGE_TRADITIONS.filter((item) => {
    const matchesPillar = pillar === 'All' || item.pillar === pillar;
    const matchesQuery =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.region.toLowerCase().includes(query) ||
      item.summary.toLowerCase().includes(query) ||
      item.practices.toLowerCase().includes(query) ||
      item.communitySignificance.toLowerCase().includes(query);
    return matchesPillar && matchesQuery;
  });

  return res.json({
    pillars: VILLAGE_PILLARS,
    entries,
  });
}
