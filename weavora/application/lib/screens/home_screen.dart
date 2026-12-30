import 'package:flutter/material.dart';
import '../core/theme/app_theme.dart';
import '../widgets/weavora_card.dart';
import '../widgets/weavora_logo.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  int _selectedIndex = 0;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        titleSpacing: 16,
        title: const Row(
          children: [
            WeavoraLogo(size: 32),
            SizedBox(width: 10),
            Text('Weavora'),
          ],
        ),
        actions: [
          Padding(
            padding: const EdgeInsets.only(right: 12),
            child: TextButton.icon(
              onPressed: () => Navigator.pushNamed(context, '/login'),
              icon: const Icon(Icons.login_rounded, size: 18),
              label: const Text('Sign In'),
            ),
          ),
        ],
        bottom: const PreferredSize(
          preferredSize: Size.fromHeight(1),
          child: Divider(height: 1, color: AppTheme.border),
        ),
      ),
      body: IndexedStack(
        index: _selectedIndex,
        children: const [
          _OverviewTab(),
          _WorkspacesTab(),
          _ArchitectureTab(),
        ],
      ),
      bottomNavigationBar: NavigationBar(
        selectedIndex: _selectedIndex,
        backgroundColor: AppTheme.surface,
        indicatorColor: AppTheme.primarySoft,
        onDestinationSelected: (index) => setState(() => _selectedIndex = index),
        destinations: const [
          NavigationDestination(
            icon: Icon(Icons.home_outlined),
            selectedIcon: Icon(Icons.home_rounded, color: AppTheme.primary),
            label: 'Home',
          ),
          NavigationDestination(
            icon: Icon(Icons.collections_bookmark_outlined),
            selectedIcon: Icon(Icons.collections_bookmark_rounded, color: AppTheme.primary),
            label: 'Collections',
          ),
          NavigationDestination(
            icon: Icon(Icons.hub_outlined),
            selectedIcon: Icon(Icons.hub_rounded, color: AppTheme.primary),
            label: 'Platform',
          ),
        ],
      ),
    );
  }
}

class _OverviewTab extends StatelessWidget {
  const _OverviewTab();

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        Container(
          padding: const EdgeInsets.all(20),
          decoration: BoxDecoration(
            borderRadius: BorderRadius.circular(16),
            gradient: const LinearGradient(
              colors: [Color(0xFF312E81), AppTheme.primary, AppTheme.secondary],
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
            ),
          ),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                decoration: BoxDecoration(
                  color: Colors.white.withValues(alpha: 0.16),
                  borderRadius: BorderRadius.circular(999),
                ),
                child: const Text(
                  'CULTURE & HERITAGE',
                  style: TextStyle(
                    color: Colors.white,
                    fontSize: 11,
                    fontWeight: FontWeight.w700,
                    letterSpacing: 0.6,
                  ),
                ),
              ),
              const SizedBox(height: 12),
              const Text(
                'Weaving Living Heritage',
                style: TextStyle(
                  color: Colors.white,
                  fontSize: 22,
                  fontWeight: FontWeight.w800,
                ),
              ),
              const SizedBox(height: 6),
              Text(
                'Weavora preserves regional crafts, monuments, folk arts, and ancestral community stories for future generations.',
                style: TextStyle(
                  color: Colors.white.withValues(alpha: 0.92),
                  fontSize: 13.5,
                  height: 1.45,
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 16),
        const Row(
          children: [
            Expanded(child: _MetricTile(label: 'Heritage Pillars', value: '4 Core', note: 'Crafts · Sites · Arts')),
            SizedBox(width: 12),
            Expanded(child: _MetricTile(label: 'Mission', value: 'Archive', note: 'Living traditions')),
          ],
        ),
        const SizedBox(height: 18),
        const Text(
          'Our Culture & Heritage Purpose',
          style: TextStyle(
            fontSize: 16,
            fontWeight: FontWeight.w700,
            color: AppTheme.textPrimary,
          ),
        ),
        const SizedBox(height: 10),
        const WeavoraCard(
          title: 'Preserve Living Memory',
          subtitle: 'Safeguard regional weaving patterns, oral folklore, and historic knowledge.',
          icon: Icons.account_balance_rounded,
          tag: 'Heritage',
        ),
        const WeavoraCard(
          title: 'Empower Local Artisans',
          subtitle: 'Give master weavers and craftspeople a dignified digital showcase.',
          icon: Icons.volunteer_activism_rounded,
          iconColor: AppTheme.warning,
          iconBackground: AppTheme.warningSoft,
          tag: 'Artisans',
        ),
        const WeavoraCard(
          title: 'Festivals, Music & Roots',
          subtitle: 'Celebrate seasonal traditions, folk rhythms, and heirloom culinary culture.',
          icon: Icons.music_note_rounded,
          iconColor: AppTheme.secondary,
          iconBackground: AppTheme.secondarySoft,
          tag: 'Traditions',
        ),
        const SizedBox(height: 8),
        ElevatedButton.icon(
          onPressed: () => Navigator.pushNamed(context, '/login'),
          icon: const Icon(Icons.edit_note_rounded, size: 19),
          label: const Text('Sign In to Contribute a Story'),
        ),
      ],
    );
  }
}

class _WorkspacesTab extends StatelessWidget {
  const _WorkspacesTab();

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: const [
        WeavoraCard(
          title: 'Handloom & Textiles',
          subtitle: 'Documenting natural dyes, loom lineages, and woven cultural motifs.',
          icon: Icons.texture_rounded,
          tag: 'Artisans',
        ),
        WeavoraCard(
          title: 'Sacred Sites & Monuments',
          subtitle: 'Architectural heritage, stone carvings, and regional conservation stories.',
          icon: Icons.temple_hindu_rounded,
          iconColor: AppTheme.warning,
          iconBackground: AppTheme.warningSoft,
          tag: 'Landmarks',
        ),
        WeavoraCard(
          title: 'Folk Arts & Oral Histories',
          subtitle: 'Community melodies, regional dances, and storytelling passed across generations.',
          icon: Icons.theater_comedy_rounded,
          iconColor: AppTheme.success,
          iconBackground: AppTheme.successSoft,
          tag: 'Folklore',
        ),
      ],
    );
  }
}

class _ArchitectureTab extends StatelessWidget {
  const _ArchitectureTab();

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: const [
        WeavoraCard(
          title: 'Frontend Web',
          subtitle: 'React + Vite client inside weavora/frontend/.',
          icon: Icons.web_rounded,
          tag: 'Web',
        ),
        WeavoraCard(
          title: 'Backend API',
          subtitle: 'Node.js + Express service inside weavora/backend/.',
          icon: Icons.dns_rounded,
          iconColor: AppTheme.secondary,
          iconBackground: AppTheme.secondarySoft,
          tag: 'REST',
        ),
        WeavoraCard(
          title: 'Database',
          subtitle: 'SQL schema, migrations, and seeds inside weavora/database/.',
          icon: Icons.storage_rounded,
          iconColor: AppTheme.success,
          iconBackground: AppTheme.successSoft,
          tag: 'SQL',
        ),
        WeavoraCard(
          title: 'Application',
          subtitle: 'Cross-platform Flutter client inside weavora/application/.',
          icon: Icons.smartphone_rounded,
          iconColor: AppTheme.warning,
          iconBackground: AppTheme.warningSoft,
          tag: 'Mobile',
        ),
      ],
    );
  }
}

class _MetricTile extends StatelessWidget {
  final String label;
  final String value;
  final String note;

  const _MetricTile({
    required this.label,
    required this.value,
    required this.note,
  });

  @override
  Widget build(BuildContext context) {
    return Card(
      child: Padding(
        padding: const EdgeInsets.all(14),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Text(label, style: const TextStyle(color: AppTheme.textMuted, fontSize: 12)),
            const SizedBox(height: 4),
            Text(
              value,
              style: const TextStyle(
                color: AppTheme.textPrimary,
                fontSize: 22,
                fontWeight: FontWeight.w800,
              ),
            ),
            const SizedBox(height: 2),
            Text(
              note,
              style: const TextStyle(
                color: AppTheme.success,
                fontSize: 12,
                fontWeight: FontWeight.w600,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
