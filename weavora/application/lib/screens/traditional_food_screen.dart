import 'package:flutter/material.dart';
import '../core/theme/app_theme.dart';
import '../widgets/weavora_card.dart';

class TraditionalFoodScreen extends StatefulWidget {
  const TraditionalFoodScreen({super.key});

  @override
  State<TraditionalFoodScreen> createState() => _TraditionalFoodScreenState();
}

class _TraditionalFoodScreenState extends State<TraditionalFoodScreen> {
  String _selectedRegion = 'All';

  static const _regions = [
    'All',
    'South India',
    'North India',
    'West India',
    'East India',
    'Pan-Indian',
  ];

  static const _dishes = [
    (
      name: 'Sakkarai Pongal (Sweet Harvest Pongal)',
      region: 'South India',
      subtitle:
          'Ingredients: Raw rice, yellow moong dal, jaggery, ghee, cardamom, cashews.\n'
          'Recipe: Simmer rice & dal until soft, fold in melted jaggery, finish with ghee cashews.\n'
          'Culture: Cooked in earthen pots during Pongal as harvest gratitude.',
      icon: Icons.rice_bowl_rounded,
      color: AppTheme.warning,
      bg: AppTheme.warningSoft,
    ),
    (
      name: 'Avial & Banana-Leaf Sadya',
      region: 'South India',
      subtitle:
          'Ingredients: Native vegetables, fresh coconut, cumin, curd, coconut oil, curry leaves.\n'
          'Recipe: Steam vegetables gently, coat with coconut-cumin paste and curd, drizzle coconut oil.\n'
          'Culture: Core dish of Onam Sadya balancing six Ayurvedic tastes (Shadrasa).',
      icon: Icons.eco_rounded,
      color: AppTheme.success,
      bg: AppTheme.successSoft,
    ),
    (
      name: 'Dal Baati Churma',
      region: 'West India',
      subtitle:
          'Ingredients: Coarse wheat flour, ghee, five lentils, cumin, jaggery, almonds.\n'
          'Recipe: Roast wheat baatis over embers, serve with tempered panchmel dal and sweet churma.\n'
          'Culture: Desert heritage dish crafted for hospitality and long-keeping nutrition.',
      icon: Icons.local_dining_rounded,
      color: AppTheme.warning,
      bg: AppTheme.warningSoft,
    ),
    (
      name: 'Litti Chokha',
      region: 'East India',
      subtitle:
          'Ingredients: Wheat flour, sattu (gram flour), mustard oil, ajwain, brinjal, tomato.\n'
          'Recipe: Roast sattu-stuffed wheat spheres over embers and pair with smoky mashed chokha.\n'
          'Culture: Iconic rural hearth staple of Bihar and eastern Uttar Pradesh.',
      icon: Icons.outdoor_grill_rounded,
      color: AppTheme.primary,
      bg: AppTheme.primarySoft,
    ),
    (
      name: 'Ragi Mudde & Village Greens Saaru',
      region: 'Pan-Indian',
      subtitle:
          'Ingredients: Finger millet (ragi) flour, toor dal, amaranth greens, pepper, tamarind.\n'
          'Recipe: Whisk ragi flour into boiling water until glossy, shape warm spheres, serve with saaru.\n'
          'Culture: Celebrates drought-resilient heirloom millet agriculture.',
      icon: Icons.grain_rounded,
      color: AppTheme.success,
      bg: AppTheme.successSoft,
    ),
    (
      name: 'Sarson Ka Saag & Makki Di Roti',
      region: 'North India',
      subtitle:
          'Ingredients: Mustard greens, bathua, maize flour, ginger, garlic, white butter.\n'
          'Recipe: Slow-cook greens in an earthen handi and pair with hand-patted maize rotis.\n'
          'Culture: Quintessential Punjab winter harvest feast enjoyed around Lohri.',
      icon: Icons.restaurant_menu_rounded,
      color: AppTheme.secondary,
      bg: AppTheme.secondarySoft,
    ),
  ];

  @override
  Widget build(BuildContext context) {
    final visible = _selectedRegion == 'All'
        ? _dishes
        : _dishes.where((d) => d.region == _selectedRegion).toList();

    return Scaffold(
      appBar: AppBar(title: const Text('Traditional Food')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Container(
            padding: const EdgeInsets.all(18),
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(16),
              gradient: const LinearGradient(
                colors: [Color(0xFF1E1B4B), AppTheme.primary, AppTheme.secondary],
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
              ),
            ),
            child: const Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'REGIONAL DISHES · RECIPES · FOOD CULTURE',
                  style: TextStyle(
                    color: Colors.white70,
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                    letterSpacing: 0.6,
                  ),
                ),
                SizedBox(height: 8),
                Text(
                  'Culinary Heritage of India',
                  style: TextStyle(color: Colors.white, fontSize: 20, fontWeight: FontWeight.w800),
                ),
                SizedBox(height: 4),
                Text(
                  'Explore regional recipes, heirloom millets, Shadrasa balance, and zero-waste dining customs.',
                  style: TextStyle(color: Colors.white, fontSize: 13.5, height: 1.4),
                ),
              ],
            ),
          ),
          const SizedBox(height: 14),
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(
              children: _regions.map((region) {
                return Padding(
                  padding: const EdgeInsets.only(right: 8),
                  child: ChoiceChip(
                    label: Text(region),
                    selected: _selectedRegion == region,
                    onSelected: (_) => setState(() => _selectedRegion = region),
                  ),
                );
              }).toList(),
            ),
          ),
          const SizedBox(height: 14),
          ...visible.map(
            (dish) => WeavoraCard(
              title: dish.name,
              subtitle: dish.subtitle,
              icon: dish.icon,
              iconColor: dish.color,
              iconBackground: dish.bg,
              tag: dish.region,
            ),
          ),
        ],
      ),
    );
  }
}
