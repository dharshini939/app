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
            icon: Icon(Icons.dashboard_outlined),
            selectedIcon: Icon(Icons.dashboard_rounded, color: AppTheme.primary),
            label: 'Overview',
          ),
          NavigationDestination(
            icon: Icon(Icons.workspaces_outline),
            selectedIcon: Icon(Icons.workspaces_rounded, color: AppTheme.primary),
            label: 'Workspaces',
          ),
          NavigationDestination(
            icon: Icon(Icons.hub_outlined),
            selectedIcon: Icon(Icons.hub_rounded, color: AppTheme.primary),
            label: 'Stack',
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
                  'PHASE 2 · UI/UX DESIGN',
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
                'Connected Workspace Platform',
                style: TextStyle(
                  color: Colors.white,
                  fontSize: 21,
                  fontWeight: FontWeight.w800,
                ),
              ),
              const SizedBox(height: 6),
              Text(
                'Unified design system across Web, REST API, SQL Database, and Flutter.',
                style: TextStyle(
                  color: Colors.white.withValues(alpha: 0.9),
                  fontSize: 13.5,
                  height: 1.4,
                ),
              ),
            ],
          ),
        ),
        const SizedBox(height: 16),
        const Row(
          children: [
            Expanded(child: _MetricTile(label: 'Layers', value: '4 / 4', note: 'Initialized')),
            SizedBox(width: 12),
            Expanded(child: _MetricTile(label: 'Design System', value: 'M3', note: 'Synced tokens')),
          ],
        ),
        const SizedBox(height: 18),
        const Text(
          'Core Modules',
          style: TextStyle(
            fontSize: 16,
            fontWeight: FontWeight.w700,
            color: AppTheme.textPrimary,
          ),
        ),
        const SizedBox(height: 10),
        const WeavoraCard(
          title: 'Phase 2 UI/UX System',
          subtitle: 'Consistent Indigo & Cyan palette, Material 3 typography, and rounded iconography.',
          icon: Icons.palette_rounded,
          tag: 'Design',
        ),
        const WeavoraCard(
          title: 'REST API Connectivity',
          subtitle: 'Configured for /api/health and /api/auth endpoints on the Express backend.',
          icon: Icons.cloud_done_rounded,
          iconColor: AppTheme.secondary,
          iconBackground: AppTheme.secondarySoft,
          tag: 'API',
        ),
        const SizedBox(height: 8),
        ElevatedButton.icon(
          onPressed: () => Navigator.pushNamed(context, '/login'),
          icon: const Icon(Icons.lock_open_rounded, size: 18),
          label: const Text('Open Sign In Screen'),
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
          title: 'Weavora Core',
          subtitle: 'Primary workspace aligned with database/schema.sql and starter seed data.',
          icon: Icons.folder_special_rounded,
          tag: 'Active',
        ),
        WeavoraCard(
          title: 'Design System',
          subtitle: 'Shared visual tokens, button styles, and card components.',
          icon: Icons.style_rounded,
          iconColor: AppTheme.secondary,
          iconBackground: AppTheme.secondarySoft,
          tag: 'UI Kit',
        ),
        WeavoraCard(
          title: 'Mobile Client',
          subtitle: 'Flutter Material 3 application shell ready for feature modules.',
          icon: Icons.phone_android_rounded,
          iconColor: AppTheme.success,
          iconBackground: AppTheme.successSoft,
          tag: 'Flutter',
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
