import { FOOD_CULTURE_PRINCIPLES, FOOD_REGIONS, TRADITIONAL_FOODS } from '../data/foods.data.js';

/**
 * Returns traditional foods, regional dishes, recipes, and food culture principles.
 */
export function listTraditionalFoods(req, res) {
  const region = String(req.query?.region || 'All').trim();
  const query = String(req.query?.q || '').trim().toLowerCase();

  const dishes = TRADITIONAL_FOODS.filter((item) => {
    const matchesRegion = region === 'All' || item.region === region;
    const matchesQuery =
      !query ||
      item.dishName.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.foodCulture.toLowerCase().includes(query) ||
      item.ingredients.some((ing) => ing.toLowerCase().includes(query));
    return matchesRegion && matchesQuery;
  });

  return res.json({
    regions: FOOD_REGIONS,
    principles: FOOD_CULTURE_PRINCIPLES,
    dishes,
  });
}
