-- Seed 003: Rural Lifestyle, Village Traditions, Traditional Occupations & Cultural Practices

INSERT OR IGNORE INTO village_traditions (
  slug, title, pillar, region, summary, practices, community_significance
) VALUES
  (
    'dawn-courtyard-rural-lifestyle',
    'Dawn Courtyard & Agrarian Rural Lifestyle',
    'Rural Lifestyle',
    'Villages Across India',
    'Village mornings begin at sunrise with courtyard sweeping, rice-flour kolam drawing, cattle care, and shared well-side conversations.',
    'Mud-plastered and lime-washed verandas (thinnai), clay water pots, solar grain drying, and seasonal farm rhythms.',
    'Nurtures low-waste ecological living, neighborhood interdependence, and calm daily connection with nature.'
  ),
  (
    'grama-devata-and-temple-fairs',
    'Village Temple Fairs & Grama Devata Traditions',
    'Village Traditions',
    'South & Central Rural India',
    'Annual village festivals (Thiruvizha, Jatra, Mela) honor guardian deities, sacred groves, and ancestral harvests.',
    'Processions with folk drums, decorated bullock carts, community feasts (annadanam), and all-night street theatre like Therukoothu.',
    'Unites entire villages across generations and preserves local oral legends and sacred ecology.'
  ),
  (
    'potters-weavers-and-blacksmiths',
    'Potters, Handloom Weavers & Village Artisans',
    'Traditional Occupations',
    'Rural Craft Clusters',
    'Self-reliant village economies powered by hereditary crafts: kumhar pottery, pit-loom weaving, blacksmithing, carpentry, and bamboo basketry.',
    'Locally sourced river clay, hand-spun yarn, wood-fired kilns, and seasonal bartering or village shandy (weekly haat) trade.',
    'Sustains zero-plastic utility goods, rural employment, and centuries of embodied material knowledge.'
  ),
  (
    'panchayat-chaupal-and-kudimaramathu',
    'Chaupal Gatherings & Shared Water Stewardship',
    'Cultural Practices',
    'Pan-Indian Rural Communities',
    'Collective village decision-making under banyan trees (Gram Sabha / Chaupal) paired with cooperative maintenance of lakes and canals (Kudimaramathu).',
    'Elders mediate disputes amicably while families contribute shared labor to desilt tanks before monsoon rains.',
    'Models grassroots democracy, shared responsibility, and climate-resilient community water conservation.'
  );
