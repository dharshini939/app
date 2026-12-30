import {
  FEATURED_CONTENT,
  HERITAGE_CATEGORIES,
  INDIAN_CULTURAL_IMPORTANCE,
} from '../data/heritage.data.js';

/**
 * Returns detailed Indian culture, heritage, traditions, and cultural importance entries.
 */
export function listHeritageEntries(req, res) {
  const category = String(req.query?.category || 'All').trim();
  const query = String(req.query?.q || '').trim().toLowerCase();

  const entries = FEATURED_CONTENT.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    const matchesQuery =
      !query ||
      item.title.toLowerCase().includes(query) ||
      item.region.toLowerCase().includes(query) ||
      item.summary.toLowerCase().includes(query) ||
      item.traditionsAndPractices.toLowerCase().includes(query) ||
      item.culturalImportance.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  return res.json({
    entries,
    categories: HERITAGE_CATEGORIES,
    culturalImportance: INDIAN_CULTURAL_IMPORTANCE,
  });
}
