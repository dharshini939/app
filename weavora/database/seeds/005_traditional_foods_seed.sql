-- Seed 005: Traditional Indian Foods, Regional Dishes, Recipes & Food Culture

INSERT OR IGNORE INTO traditional_foods (
  slug, dish_name, region, category, description, ingredients, recipe_steps, food_culture
) VALUES
  (
    'sakkarai-pongal',
    'Sakkarai Pongal (Sweet Harvest Pongal)',
    'South India',
    'Festive Dish',
    'Caramelized jaggery and newly harvested rice simmered with moong dal, cardamom, cashews, and ghee.',
    'Raw rice, yellow moong dal, palm/cane jaggery, ghee, green cardamom, cashews, raisins.',
    'Dry-roast moong dal, cook with rice until soft, fold in melted jaggery syrup, and finish with ghee-fried cashews and cardamom.',
    'Prepared outdoors in decorated earthen pots during Pongal as a sacred offering of harvest gratitude.'
  ),
  (
    'kerala-sadya-avial',
    'Kerala Sadya & Avial',
    'South India',
    'Community Feast',
    'Wholesome medley of native vegetables simmered in fresh ground coconut, cumin, yogurt, and raw coconut oil.',
    'Raw banana, yam, drumstick, ash gourd, grated coconut, green chilies, cumin, curd, curry leaves, coconut oil.',
    'Simmer cut vegetables with turmeric, fold in coarsely ground coconut-cumin paste, stir in curd off-heat, and drizzle coconut oil with curry leaves.',
    'Served on fresh banana leaves alongside 20+ seasonal dishes balancing the six Ayurvedic tastes (Shadrasa).'
  ),
  (
    'dal-baati-churma',
    'Dal Baati Churma',
    'West India',
    'Regional Classic',
    'Crisp baked wheat-flour baatis paired with five-lentil panchmel dal and sweet cardamom-crumbled churma.',
    'Coarse whole wheat flour, ghee, toor/moong/chana/urad/masoor dals, cumin, asafoetida, jaggery.',
    'Knead stiff wheat dough into rounds and roast over embers; temper boiled panchmel lentils with ghee spices; crush extra baati with jaggery and nuts.',
    'Born in Rajasthan''s arid regions as a long-keeping, energy-rich traveler and royal celebration meal.'
  ),
  (
    'litti-chokha',
    'Litti Chokha',
    'East India',
    'Rustic Staple',
    'Wood-roasted whole-wheat spheres stuffed with spiced roasted gram flour (sattu) served with smoky mashed vegetables.',
    'Wheat flour, sattu (roasted Bengal gram), ajwain, mustard oil, pickle masala, brinjal, tomato, potato, garlic.',
    'Stuff spiced sattu filling into wheat dough, roast over charcoal until blistered, dip in ghee, and serve with fire-roasted brinjal-tomato chokha.',
    'A deeply rooted rural staple from Bihar and eastern Uttar Pradesh valued for nutrition, portability, and rustic hearth flavor.'
  ),
  (
    'ragi-mudde-and-millet-bakes',
    'Ragi Mudde & Heirloom Millet Meals',
    'Central & South India',
    'Heirloom Grains',
    'Steamed finger-millet (ragi) balls eaten with spiced lentil-vegetable saaru, honoring drought-resilient village farming.',
    'Finger millet flour, water, salt, ghee, toor dal, tamarind, coriander, black pepper.',
    'Whisk millet flour smoothly into boiling water until glossy and thick, roll into warm spheres, and pair with hot sambar or soppu saaru.',
    'Reflects agrarian sustainability and preventive health through mineral-rich native grains.'
  );
