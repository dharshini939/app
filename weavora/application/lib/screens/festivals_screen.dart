import 'package:flutter/material.dart';
import '../core/theme/app_theme.dart';
import '../widgets/weavora_card.dart';

class FestivalsScreen extends StatefulWidget {
  const FestivalsScreen({super.key});

  @override
  State<FestivalsScreen> createState() => _FestivalsScreenState();
}

class _FestivalsScreenState extends State<FestivalsScreen> {
  String _selectedSeason = 'All';

  static const _seasons = ['All', 'Harvest', 'Autumn', 'Spring', 'Regional & Temple'];

  static const _festivals = [
    (
      name: 'Pongal & Makar Sankranti',
      season: 'Harvest',
      subtitle:
          'Celebration: Four-day harvest thanksgiving.\n'
          'Customs: Clay-pot pongal boiling, rice-flour kolams, Mattu Pongal cattle honors.\n'
          'History: Celebrated since the Sangam era (Thai Niradal) for solar gratitude.',
      icon: Icons.wb_sunny_rounded,
      color: AppTheme.warning,
      bg: AppTheme.warningSoft,
    ),
    (
      name: 'Diwali (Deepavali)',
      season: 'Autumn',
      subtitle:
          'Celebration: Five-day Festival of Lights.\n'
          'Customs: Earthen oil diyas, rangoli courtyards, Chopda Pujan & sweets.\n'
          'History: Honors Ramayana homecoming and ancient autumn renewal.',
      icon: Icons.local_fire_department_rounded,
      color: AppTheme.warning,
      bg: AppTheme.warningSoft,
    ),
    (
      name: 'Onam',
      season: 'Harvest',
      subtitle:
          'Celebration: Ten-day Kerala harvest festival.\n'
          'Customs: Pookkalam flower mandalas, Vallam Kali boat races, 26-dish Onasadya.\n'
          'History: Remembers the egalitarian golden age of King Mahabali.',
      icon: Icons.spa_rounded,
      color: AppTheme.success,
      bg: AppTheme.successSoft,
    ),
    (
      name: 'Navratri, Durga Puja & Vijayadashami',
      season: 'Autumn',
      subtitle:
          'Celebration: Nine nights of dance, craft, and learning.\n'
          'Customs: Bommai Golu dolls, Garba dances, pandals, Vidyarambham.\n'
          'History: Preserves folk pottery, classical arts, and epic storytelling.',
      icon: Icons.celebration_rounded,
      color: AppTheme.primary,
      bg: AppTheme.primarySoft,
    ),
    (
      name: 'Holi (Vasantaotsava)',
      season: 'Spring',
      subtitle:
          'Celebration: Festival of spring colors and unity.\n'
          'Customs: Holika Dahan bonfire, folk songs, herbal gulal colors.\n'
          'History: Depicted in Sanskrit plays and Vijayanagara stone reliefs.',
      icon: Icons.palette_rounded,
      color: AppTheme.secondary,
      bg: AppTheme.secondarySoft,
    ),
    (
      name: 'Bihu & Baisakhi',
      season: 'Regional & Temple',
      subtitle:
          'Celebration: Agrarian New Year in Assam & Punjab.\n'
          'Customs: Bihu dhol-pepa dances, Muga silk, Bhangra & community langars.\n'
          'History: Baisakhi also marks the 1699 founding of the Khalsa.',
      icon: Icons.music_note_rounded,
      color: AppTheme.primary,
      bg: AppTheme.primarySoft,
    ),
  ];

  @override
  Widget build(BuildContext context) {
    final visible = _selectedSeason == 'All'
        ? _festivals
        : _festivals.where((f) => f.season == _selectedSeason).toList();

    return Scaffold(
      appBar: AppBar(title: const Text('Traditional Festivals')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Container(
            padding: const EdgeInsets.all(18),
            decoration: BoxDecoration(
              borderRadius: BorderRadius.circular(16),
              gradient: const LinearGradient(
                colors: [Color(0xFF312E81), AppTheme.primary, AppTheme.secondary],
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
              ),
            ),
            child: const Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  'CELEBRATIONS · CUSTOMS · HISTORY',
                  style: TextStyle(
                    color: Colors.white70,
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                    letterSpacing: 0.6,
                  ),
                ),
                SizedBox(height: 8),
                Text(
                  'Traditional Indian Festivals',
                  style: TextStyle(color: Colors.white, fontSize: 20, fontWeight: FontWeight.w800),
                ),
                SizedBox(height: 4),
                Text(
                  'Explore seasonal celebrations, sacred rituals, and the historical significance of India’s festivals.',
                  style: TextStyle(color: Colors.white, fontSize: 13.5, height: 1.4),
                ),
              ],
            ),
          ),
          const SizedBox(height: 14),
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(
              children: _seasons.map((season) {
                return Padding(
                  padding: const EdgeInsets.only(right: 8),
                  child: ChoiceChip(
                    label: Text(season),
                    selected: _selectedSeason == season,
                    onSelected: (_) => setState(() => _selectedSeason = season),
                  ),
                );
              }).toList(),
            ),
          ),
          const SizedBox(height: 14),
          ...visible.map(
            (festival) => WeavoraCard(
              title: festival.name,
              subtitle: festival.subtitle,
              icon: festival.icon,
              iconColor: festival.color,
              iconBackground: festival.bg,
              tag: festival.season,
            ),
          ),
        ],
      ),
    );
  }
}
