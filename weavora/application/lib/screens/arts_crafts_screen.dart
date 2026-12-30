import 'package:flutter/material.dart';
import '../core/theme/app_theme.dart';
import '../widgets/weavora_card.dart';

class ArtsCraftsScreen extends StatefulWidget {
  const ArtsCraftsScreen({super.key});

  @override
  State<ArtsCraftsScreen> createState() => _ArtsCraftsScreenState();
}

class _ArtsCraftsScreenState extends State<ArtsCraftsScreen> {
  String _selectedDiscipline = 'All';

  static const _disciplines = [
    'All',
    'Pottery',
    'Weaving',
    'Painting',
    'Handicrafts',
    'Metal & Stone',
  ];

  static const _items = [
    (
      title: 'Karigiri Terracotta & Jaipur Blue Pottery',
      discipline: 'Pottery',
      subtitle:
          'Materials: River clay, quartz powder, multani mitti.\n'
          'Technique: Hand-thrown on wheels, painted with mineral oxides, wood-kiln fired.\n'
          'Heritage: Zero-plastic clayware sustaining rural potter families.',
      icon: Icons.egg_alt_rounded,
      color: AppTheme.warning,
      bg: AppTheme.warningSoft,
    ),
    (
      title: 'Kanchipuram Korvai & Pochampally Ikat Weaving',
      discipline: 'Weaving',
      subtitle:
          'Materials: Mulberry silk, handspun cotton, gold zari.\n'
          'Technique: Tie-dyed Ikat yarns or three-shuttle Korvai pit-loom interlocking.\n'
          'Heritage: GI-protected handloom mastery across India.',
      icon: Icons.texture_rounded,
      color: AppTheme.primary,
      bg: AppTheme.primarySoft,
    ),
    (
      title: 'Madhubani, Warli & Pattachitra Painting',
      discipline: 'Painting',
      subtitle:
          'Materials: Rice paste, bamboo twigs, turmeric, indigo.\n'
          'Technique: Freehand double-line ink work and natural pigment storytelling.\n'
          'Heritage: Empowers women artisan guilds and folk memory.',
      icon: Icons.brush_rounded,
      color: AppTheme.secondary,
      bg: AppTheme.secondarySoft,
    ),
    (
      title: 'Channapatna Toys & Bamboo Handicrafts',
      discipline: 'Handicrafts',
      subtitle:
          'Materials: Ivory wood, natural lac, split bamboo, vegetable dyes.\n'
          'Technique: Lathe-turned wood burnished with lac and handwoven cane basketry.\n'
          'Heritage: Non-toxic crafts and sustainable forest stewardship.',
      icon: Icons.toys_rounded,
      color: AppTheme.success,
      bg: AppTheme.successSoft,
    ),
    (
      title: 'Swamimalai Bronze & Bastar Dokra Metalcraft',
      discipline: 'Metal & Stone',
      subtitle:
          'Materials: Beeswax, alluvial clay, brass, bronze.\n'
          'Technique: Lost-wax casting (Madhuchista Vidhana) poured into clay molds.\n'
          'Heritage: Carries forward Chola metallurgy and tribal sculpture.',
      icon: Icons.account_balance_rounded,
      color: AppTheme.primary,
      bg: AppTheme.primarySoft,
    ),
  ];

  @override
  Widget build(BuildContext context) {
    final visible = _selectedDiscipline == 'All'
        ? _items
        : _items.where((i) => i.discipline == _selectedDiscipline).toList();

    return Scaffold(
      appBar: AppBar(title: const Text('Arts & Crafts')),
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
                  'POTTERY · WEAVING · PAINTING · HANDICRAFTS',
                  style: TextStyle(
                    color: Colors.white70,
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                    letterSpacing: 0.6,
                  ),
                ),
                SizedBox(height: 8),
                Text(
                  'Traditional Arts & Crafts',
                  style: TextStyle(color: Colors.white, fontSize: 20, fontWeight: FontWeight.w800),
                ),
                SizedBox(height: 4),
                Text(
                  'Discover India’s terracotta pottery, pit-loom weaving, folk painting, lacquerware, and lost-wax bronzes.',
                  style: TextStyle(color: Colors.white, fontSize: 13.5, height: 1.4),
                ),
              ],
            ),
          ),
          const SizedBox(height: 14),
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(
              children: _disciplines.map((discipline) {
                return Padding(
                  padding: const EdgeInsets.only(right: 8),
                  child: ChoiceChip(
                    label: Text(discipline),
                    selected: _selectedDiscipline == discipline,
                    onSelected: (_) => setState(() => _selectedDiscipline = discipline),
                  ),
                );
              }).toList(),
            ),
          ),
          const SizedBox(height: 14),
          ...visible.map(
            (item) => WeavoraCard(
              title: item.title,
              subtitle: item.subtitle,
              icon: item.icon,
              iconColor: item.color,
              iconBackground: item.bg,
              tag: item.discipline,
            ),
          ),
        ],
      ),
    );
  }
}
