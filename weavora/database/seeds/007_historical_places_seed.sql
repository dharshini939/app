-- Seed 007: Historical Monuments, Heritage Buildings, Temples & Cultural Locations

INSERT OR IGNORE INTO historical_places (
  slug, name, place_type, location, era_built, description, architectural_highlights, cultural_significance
) VALUES
  (
    'brihadeeswarar-temple-thanjavur',
    'Brihadeeswarar Temple (Peruvudaiyar Kovil)',
    'Temples',
    'Thanjavur, Tamil Nadu',
    '1010 CE (Rajaraja Chola I)',
    'Monumental Chola granite temple featuring a towering 66-meter vimana and expansive pillared courtyards.',
    'Built with interlocking granite without mortar, crowned by an 80-ton monolithic stone dome and Chola frescoes.',
    'UNESCO World Heritage site symbolizing Chola architectural engineering, bronze art, and classical music patronage.'
  ),
  (
    'hampi-monuments',
    'Group of Monuments at Hampi',
    'Monuments',
    'Vijayanagara, Karnataka',
    '14th–16th Century CE (Vijayanagara Empire)',
    'Vast boulder-strewn capital city housing the iconic stone chariot, Vittala Temple musical pillars, and royal enclosures.',
    'Dravidian temple complexes, granite aqueducts, stepped tanks (Pushkarani), and Lotus Mahal pavilion.',
    'Preserves the urban planning, cosmopolitan markets, and sculptural zenith of South India''s Vijayanagara era.'
  ),
  (
    'rani-ki-vav-stepwell',
    'Rani ki Vav (Queen''s Stepwell)',
    'Heritage Buildings',
    'Patan, Gujarat',
    '11th Century CE (Chaulukya Dynasty)',
    'Subterranean seven-storey inverted temple designed for water storage and cool community gathering.',
    'Over 500 principal sculptures and geometric stepped corridors carved in Maru-Gurjara architectural style.',
    'Celebrated as a masterpiece of ancient Indian rainwater conservation and sacred subterranean art.'
  ),
  (
    'konark-sun-temple',
    'Konark Sun Temple',
    'Temples',
    'Konark, Odisha',
    '13th Century CE (King Narasimhadeva I)',
    'Colossal sandstone chariot of Surya featuring twelve pairs of intricately carved sundial wheels pulled by seven stone horses.',
    'Kalinga-style temple sculpture with functional astronomical sundial spokes and precision stone masonry.',
    'Embodies coastal Odisha''s maritime prosperity, astronomical science, and Kalinga artistry.'
  ),
  (
    'ajanta-ellora-and-nalanda',
    'Ajanta, Ellora & Ancient Nalanda',
    'Cultural Locations',
    'Maharashtra & Bihar',
    '2nd Century BCE – 12th Century CE',
    'Rock-cut monastic sanctuaries, the monolithic Kailasa Temple carved top-down from basalt, and ancient Nalanda Mahavihara.',
    'Natural mineral murals at Ajanta, multi-faith caves at Ellora, and brick residential university halls at Nalanda.',
    'Illustrates centuries of pluralism, cave engineering, and India''s historic role as a global center of learning.'
  );
