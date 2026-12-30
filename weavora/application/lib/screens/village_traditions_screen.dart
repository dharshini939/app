import 'package:flutter/material.dart';
import '../core/theme/app_theme.dart';
import '../widgets/weavora_card.dart';

class VillageTraditionsScreen extends StatefulWidget {
  const VillageTraditionsScreen({super.key});

  @override
  State<VillageTraditionsScreen> createState() => _VillageTraditionsScreenState();
}

class _VillageTraditionsScreenState extends State<VillageTraditionsScreen> {
  String _selectedPillar = 'All';

  static const _pillars = [
    'All',
    'Rural Lifestyle',
    'Village Traditions',
    'Traditional Occupations',
    'Cultural Practices',
  ];

  static const _entries = [
    (
      title: 'Dawn Courtyards, Thinnai & Agrarian Rhythms',
      pillar: 'Rural Lifestyle',
      subtitle:
          'Courtyard sweeping, rice-flour kolams, mud-plastered verandas, earthen water pots, and sun-drying harvests.',
      icon: Icons.cottage_rounded,
      color: AppTheme.success,
      bg: AppTheme.successSoft,
    ),
    (
      title: 'Village Temple Fairs & Sacred Groves',
      pillar: 'Village Traditions',
      subtitle:
          'Thiruvizha & Grama Jatra festivals featuring folk drums, decorated carts, annadanam feasts, and Therukoothu.',
      icon: Icons.festival_rounded,
      color: AppTheme.warning,
      bg: AppTheme.warningSoft,
    ),
    (
      title: 'Potters, Pit-Loom Weavers & Blacksmiths',
      pillar: 'Traditional Occupations',
      subtitle:
          'Hereditary artisans shaping terracotta pots, handspun textiles, and farm tools sold at weekly village haats.',
      icon: Icons.handyman_rounded,
      color: AppTheme.primary,
      bg: AppTheme.primarySoft,
    ),
    (
      title: 'Dairy Farming & Seed Stewardship',
      pillar: 'Traditional Occupations',
      subtitle:
          'Smallholder agrarian cycles, native cattle care, heirloom seed exchange, and zero-chemical composting.',
      icon: Icons.agriculture_rounded,
      color: AppTheme.success,
      bg: AppTheme.successSoft,
    ),
    (
      title: 'Kudimaramathu Water Care & Banyan Chaupal',
      pillar: 'Cultural Practices',
      subtitle:
          'Collective monsoon tank desilting and evening elder-guided consensus gatherings under banyan trees.',
      icon: Icons.water_drop_rounded,
      color: AppTheme.secondary,
      bg: AppTheme.secondarySoft,
    ),
    (
      title: 'Sowing Songs, Folk Games & Hospitality',
      pillar: 'Cultural Practices',
      subtitle:
          'Paddy-transplanting folk verses, traditional games like Pallanguzhi & Kabaddi, and warm village hospitality.',
      icon: Icons.diversity_3_rounded,
      color: AppTheme.primary,
      bg: AppTheme.primarySoft,
    ),
  ];

  @override
  Widget build(BuildContext context) {
    final visible = _selectedPillar == 'All'
        ? _entries
        : _entries.where((e) => e.pillar == _selectedPillar).toList();

    return Scaffold(
      appBar: AppBar(title: const Text('Village Traditions')),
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
                  'RURAL LIFESTYLE & VILLAGE HERITAGE',
                  style: TextStyle(
                    color: Colors.white70,
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                    letterSpacing: 0.6,
                  ),
                ),
                SizedBox(height: 8),
                Text(
                  'Heart of Rural India',
                  style: TextStyle(color: Colors.white, fontSize: 20, fontWeight: FontWeight.w800),
                ),
                SizedBox(height: 4),
                Text(
                  'Explore agrarian rhythms, village fairs, hereditary occupations, and cooperative cultural practices.',
                  style: TextStyle(color: Colors.white, fontSize: 13.5, height: 1.4),
                ),
              ],
            ),
          ),
          const SizedBox(height: 14),
          SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(
              children: _pillars.map((pillar) {
                return Padding(
                  padding: const EdgeInsets.only(right: 8),
                  child: ChoiceChip(
                    label: Text(pillar),
                    selected: _selectedPillar == pillar,
                    onSelected: (_) => setState(() => _selectedPillar = pillar),
                  ),
                );
              }).toList(),
            ),
          ),
          const SizedBox(height: 14),
          ...visible.map(
            (entry) => WeavoraCard(
              title: entry.title,
              subtitle: entry.subtitle,
              icon: entry.icon,
              iconColor: entry.color,
              iconBackground: entry.bg,
              tag: entry.pillar,
            ),
          ),
        ],
      ),
    );
  }
}
