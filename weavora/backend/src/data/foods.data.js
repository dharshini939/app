export const FOOD_REGIONS = [
  'All',
  'South India',
  'North India',
  'West India',
  'East India',
  'Pan-Indian',
];

export const FOOD_CULTURE_PRINCIPLES = [
  {
    title: 'Six Tastes (Shadrasa) Balance',
    tag: 'Ayurvedic Science',
    description:
      'Traditional thalis and banana-leaf feasts harmonize sweet, sour, salty, bitter, pungent, and astringent flavors for digestion and wellness.',
  },
  {
    title: 'Seasonal & Zero-Waste Dining',
    tag: 'Sustainability',
    description:
      'Eating on biodegradable banana leaves or sal-leaf pattals with earthen kulhads preserves hygiene, natural aroma, and zero plastic waste.',
  },
  {
    title: 'Heirloom Grains & Fermentation',
    tag: 'Nutrition',
    description:
      'Indigenous millets (ragi, bajra, jowar) and naturally fermented idli, dosa, and kanji batters support gut health and climate resilience.',
  },
  {
    title: 'Annadanam & Shared Hospitality',
    tag: 'Food Culture',
    description:
      'Community kitchens, temple annadanam, and gurudwara langars treat sharing freshly cooked food as one of the highest cultural virtues.',
  },
];

export const TRADITIONAL_FOODS = [
  {
    id: 'sakkarai-pongal',
    dishName: 'Sakkarai Pongal (Sweet Harvest Pongal)',
    region: 'South India',
    category: 'Festive Dish',
    prepTime: '35 mins',
    description:
      'Fragrant newly harvested rice and yellow moong dal slow-simmered in cane jaggery, cardamom, nutmeg, and golden ghee.',
    ingredients: [
      '1 cup raw harvest rice',
      '1/3 cup split yellow moong dal',
      '1.25 cups grated cane or palm jaggery',
      '3 tbsp pure ghee, cashews & raisins',
      '1/2 tsp crushed green cardamom',
    ],
    recipeSteps: [
      'Dry-roast moong dal lightly until aromatic, rinse with rice, and pressure-cook or simmer in clay pot until soft.',
      'Melt jaggery with 1/2 cup water, strain impurities, and fold into the warm rice-dal base.',
      'Simmer gently for 6–8 minutes, stir in cardamom, and top with cashews and raisins roasted in ghee.',
    ],
    foodCulture:
      'Cooked outdoors in decorated earthen pots during Pongal in Tamil Nadu; overflowing milk symbolizes family abundance and gratitude.',
  },
  {
    id: 'kerala-avial-sadya',
    dishName: 'Avial & Banana-Leaf Sadya',
    region: 'South India',
    category: 'Community Feast',
    prepTime: '40 mins',
    description:
      'A colorful medley of native vegetables coated in freshly ground coconut, cumin, yogurt, curry leaves, and raw coconut oil.',
    ingredients: [
      'Raw plantain, elephant yam, drumstick, ash gourd & carrot',
      '1 cup freshly grated coconut & 1 tsp cumin seeds',
      '2 green chilies & 1/2 cup whisked curd',
      '2 tbsp cold-pressed coconut oil & fresh curry leaves',
    ],
    recipeSteps: [
      'Cut vegetables into uniform batons and steam gently with turmeric and salt until tender yet intact.',
      'Pulse coconut, cumin, and green chilies into a coarse paste and fold lightly into the vegetables.',
      'Remove from flame, stir in curd, and finish with raw coconut oil and torn curry leaves.',
    ],
    foodCulture:
      'Centerpiece of Kerala’s Onam Sadya—24+ vegetarian dishes arranged in strict traditional order on a tender banana leaf.',
  },
  {
    id: 'dal-baati-churma',
    dishName: 'Dal Baati Churma',
    region: 'West India',
    category: 'Regional Classic',
    prepTime: '55 mins',
    description:
      'Crisp ember-baked wheat dumplings (baati) served with five-lentil panchmel dal and sweet nutty crumbled churma.',
    ingredients: [
      '2 cups coarse whole wheat flour & 1/4 cup melted ghee',
      '1 cup mixed lentils (toor, moong, chana, urad, masoor)',
      'Cumin, hing, dried red chilies, turmeric & coriander',
      '1/2 cup powdered jaggery & crushed almonds for churma',
    ],
    recipeSteps: [
      'Knead coarse wheat flour with ghee, carom seeds, and warm water; bake or roast rounds until golden and cracked.',
      'Simmer mixed lentils until creamy and finish with a sizzling ghee tempering of cumin, hing, and red chili.',
      'Crush warm baatis coarsely with jaggery, cardamom, and nuts to prepare churma alongside ghee-dipped baatis.',
    ],
    foodCulture:
      'Developed in Rajasthan’s desert communities for minimal water cooking, long shelf life, and warm hospitality during gatherings.',
  },
  {
    id: 'litti-chokha',
    dishName: 'Litti Chokha',
    region: 'East India',
    category: 'Rustic Staple',
    prepTime: '50 mins',
    description:
      'Smoky whole-wheat spheres stuffed with spiced roasted gram flour (sattu) served with fire-charred brinjal and tomato chokha.',
    ingredients: [
      '2 cups whole wheat flour',
      '1 cup roasted Bengal gram flour (sattu)',
      'Mustard oil, ajwain, kalonji, garlic, ginger & pickle masala',
      '2 eggplants, 3 tomatoes & 2 boiled potatoes for chokha',
    ],
    recipeSteps: [
      'Combine sattu with chopped garlic, ginger, mustard oil, lemon juice, and ajwain into a crumbly spiced stuffing.',
      'Enclose stuffing inside wheat dough balls and roast over embers or bake until crisp and blistered, then brush with ghee.',
      'Char eggplants and tomatoes directly over flame, peel, and mash with boiled potato, raw mustard oil, onion, and green chili.',
    ],
    foodCulture:
      'Celebrated across Bihar and eastern UP as an iconic agrarian hearth meal packed with plant protein and bold mustard aroma.',
  },
  {
    id: 'ragi-mudde-saaru',
    dishName: 'Ragi Mudde & Village Greens Saaru',
    region: 'Pan-Indian',
    category: 'Heirloom Grains',
    prepTime: '25 mins',
    description:
      'Velvety steamed finger-millet (ragi) spheres served hot with spicy lentil-amaranth broth, celebrating dryland millet farming.',
    ingredients: [
      '1 cup stone-ground ragi (finger millet) flour',
      '2.25 cups water & 1 tsp ghee',
      '1/2 cup cooked toor dal & fresh amaranth greens',
      'Black pepper, cumin, garlic & tamarind extract',
    ],
    recipeSteps: [
      'Bring water with 1 tbsp ragi flour slurry and ghee to a brisk boil.',
      'Pour remaining ragi flour directly in the center, steam briefly, and stir vigorously with a wooden stick until lump-free.',
      'Shape into warm smooth balls and serve alongside spiced lentil-greens saaru.',
    ],
    foodCulture:
      'Honors India’s millet heritage—nutrient-dense, drought-tolerant grains that sustain farming households across Karnataka and Tamil Nadu.',
  },
  {
    id: 'sarson-ka-saag-makki',
    dishName: 'Sarson Ka Saag & Makki Di Roti',
    region: 'North India',
    category: 'Winter Harvest',
    prepTime: '60 mins',
    description:
      'Slow-simmered winter mustard greens paired with hand-patted golden cornmeal flatbreads and freshly churned white butter.',
    ingredients: [
      'Fresh mustard greens (sarson), spinach & bathua leaves',
      '2 tbsp maize (makki) flour for binding saag',
      '2 cups yellow maize flour for hand-patted rotis',
      'Ginger, garlic, green chilies, ghee & homemade makkhan',
    ],
    recipeSteps: [
      'Simmer chopped mustard greens, spinach, ginger, and garlic in an earthen handi until tender, then mash with makki flour.',
      'Temper with ghee, onions, and red chilies until fragrant.',
      'Knead maize flour with warm water, pat gently by hand, and roast on a hot tawa until crisp with golden spots.',
    ],
    foodCulture:
      'A quintessential Punjab winter harvest tradition enjoyed around Lohri bonfires with jaggery and freshly churned makkhan.',
  },
];
