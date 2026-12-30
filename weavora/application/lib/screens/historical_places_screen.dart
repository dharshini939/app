import 'package:flutter/material.dart';
import '../core/theme/app_theme.dart';
import '../widgets/weavora_card.dart';

class HistoricalPlacesScreen extends StatefulWidget {
  const HistoricalPlacesScreen({super.key});

  @override
  State<HistoricalPlacesScreen> createState() => _HistoricalPlacesScreenState();
}

class _HistoricalPlacesScreenState extends State<HistoricalPlacesScreen> {
  String _selectedType = 'All';

  static const _types = [
    'All',
    'Temples',
    'Monuments',
    'Heritage Buildings',
    'Cultural Locations',
  ];

  static const _places = [
    (
      name: 'Brihadeeswarar Temple (Big Temple)',
      placeType: 'Temples',
      subtitle:
          'Thanjavur, Tamil Nadu (1010 CE · UNESCO)\n'
          '66m granite vimana built without mortar; center of Chola bronzes and music.',
      icon: Icons.temple_hindu_rounded,
      color: AppTheme.warning,
      bg: AppTheme.warningSoft,
    ),
    (
      name: 'Group of Monuments at Hampi',
      placeType: 'Monuments',
      subtitle:
          'Vijayanagara, Karnataka (14th–16th Century · UNESCO)\n'
          'Vittala Temple musical pillars, Stone Chariot, Lotus Mahal, and aqueducts.',
      icon: Icons.account_balance_rounded,
      color: AppTheme.primary,
      bg: AppTheme.primarySoft,
    ),
    (
      name: 'Rani ki Vav (Queen’s Stepwell)',
      placeType: 'Heritage Buildings',
      subtitle:
          'Patan, Gujarat (11th Century · UNESCO)\n'
          'Seven-storey subterranean water sanctuary with 500+ Maru-Gurjara sculptures.',
      icon: Icons.water_rounded,
      color: AppTheme.secondary,
      bg: AppTheme.secondarySoft,
    ),
    (
      name: 'Konark Sun Temple',
      placeType: 'Temples',
      subtitle:
          'Konark, Odisha (13th Century · UNESCO)\n'
          'Monumental sandstone sun chariot with 24 sundial wheels and Kalinga carvings.',
      icon: Icons.wb_sunny_rounded,
      color: AppTheme.warning,
      bg: AppTheme.warningSoft,
    ),
    (
      name: 'Ajanta & Ellora Rock-Cut Sanctuaries',
      placeType: 'Cultural Locations',
      subtitle:
          'Maharashtra (2nd Century BCE – 10th Century CE · UNESCO)\n'
          'Ancient natural-pigment murals and the monolithic basalt Kailasa Temple.',
      icon: Icons.landscape_rounded,
      color: AppTheme.success,
      bg: AppTheme.successSoft,
    ),
    (
      name: 'Padmanabhapuram Palace & Chettinad Mansions',
      placeType: 'Heritage Buildings',
      subtitle:
          'Kanyakumari & Karaikudi, Tamil Nadu (16th–19th Century)\n'
          'Burmese teak timber courtyards and Athangudi-tiled vernacular architecture.',
      icon: Icons.villa_rounded,
      color: AppTheme.primary,
      bg: AppTheme.primarySoft,
    ),
  ];

  @override
  Widget build(BuildContext context) {
    final visible = _selectedType == 'All'
        ? _places
        : _places.where((p) => p.placeType == _selectedType).toList();

    return Scaffold(
      appBar: AppBar(title: const Text('Historical Places')),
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
                  'MONUMENTS · TEMPLES · HERITAGE BUILDINGS',
                  style: TextStyle(
                    color: Colors.white70,
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                    letterSpacing: 0.6,
                  ),
                ),
                SizedBox(height: 8),
                Text(
                  'Historical Places of India',
                  style: TextStyle(color: Colors.white, fontSize: 20, fontWeight: FontWeight.w800),
                ),
                SizedBox(height: 4),
                Text(
                  'Explore UNESCO monuments, Chola temples, stepwells, rock-cut caves, and vernacular mansions.',
                  style: TextStyle(color: Colors.white, fontSize: 13.5, height: 1.4),
                ),
              ],
            ),
          ),
          const SizedBox(height: 14),
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(
              children: _types.map((placeType) {
                return Padding(
                  padding: const EdgeInsets.only(right: 8),
                  child: ChoiceChip(
                    label: Text(placeType),
                    selected: _selectedType == placeType,
                    onSelected: (_) => setState(() => _selectedType = placeType),
                  ),
                );
              }).toList(),
            ),
          ),
          const SizedBox(height: 14),
          ...visible.map(
            (place) => WeavoraCard(
              title: place.name,
              subtitle: place.subtitle,
              icon: place.icon,
              iconColor: place.color,
              iconBackground: place.bg,
              tag: place.placeType,
            ),
          ),
        ],
      ),
    );
  }
}
