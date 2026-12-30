import 'package:flutter/material.dart';
import '../core/config/app_config.dart';
import '../core/theme/app_theme.dart';
import '../models/user_model.dart';
import '../services/api_service.dart';
import '../widgets/weavora_card.dart';
import '../widgets/weavora_logo.dart';
import 'edit_profile_screen.dart';

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  final ApiService _apiService = ApiService();
  int _selectedIndex = 0;
  String _exploreCategory = 'All';
  UserModel? _currentUser;
  String? _authToken;

  void _openExploreWithCategory(String category) {
    setState(() {
      _exploreCategory = category;
      _selectedIndex = 2;
    });
  }

  Future<void> _openAuthRoute(String routeName) async {
    final result = await Navigator.pushNamed(context, routeName);
    if (result is Map && result['user'] is UserModel) {
      setState(() {
        _currentUser = result['user'] as UserModel;
        _authToken = result['token'] as String?;
        _selectedIndex = 1;
      });
    }
  }

  void _openAboutScreen() {
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (_) => Scaffold(
          appBar: AppBar(title: const Text('About Weavora')),
          body: const _AboutTab(),
        ),
      ),
    );
  }

  Future<void> _openEditProfile() async {
    if (_currentUser == null || _authToken == null) return;
    final updated = await Navigator.push<UserModel>(
      context,
      MaterialPageRoute(
        builder: (_) => EditProfileScreen(
          user: _currentUser!,
          token: _authToken!,
          apiService: _apiService,
        ),
      ),
    );
    if (updated != null && mounted) {
      setState(() => _currentUser = updated);
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('Profile updated successfully.')),
      );
    }
  }

  Future<void> _signOut({bool allDevices = false}) async {
    final token = _authToken;
    setState(() {
      _currentUser = null;
      _authToken = null;
    });
    if (token != null) {
      try {
        if (allDevices) {
          await _apiService.logoutAll(token);
        } else {
          await _apiService.logout(token);
        }
      } catch (_) {}
    }
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text(
          allDevices
              ? 'Signed out from all active devices.'
              : 'You have been securely signed out.',
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        titleSpacing: 16,
        title: const Row(
          children: [
            WeavoraLogo(size: 32),
            SizedBox(width: 10),
            Text(AppConfig.appName),
          ],
        ),
        actions: [
          IconButton(
            tooltip: 'About Weavora',
            onPressed: _openAboutScreen,
            icon: const Icon(Icons.info_outline_rounded),
          ),
          if (_currentUser != null)
            IconButton(
              tooltip: 'Logout',
              onPressed: () => _signOut(),
              icon: const Icon(Icons.logout_rounded),
            ),
          Padding(
            padding: const EdgeInsets.only(right: 12),
            child: TextButton.icon(
              onPressed: _currentUser == null
                  ? () => _openAuthRoute('/login')
                  : () => setState(() => _selectedIndex = 4),
              icon: Icon(
                _currentUser == null ? Icons.login_rounded : Icons.verified_user_rounded,
                size: 18,
              ),
              label: Text(_currentUser == null ? 'Sign In' : _currentUser!.fullName.split(' ').first),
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
        children: [
          _HomeTab(
            onExplore: () => setState(() => _selectedIndex = 2),
            onDashboard: () => setState(() => _selectedIndex = 1),
          ),
          _DashboardTab(
            currentUser: _currentUser,
            onNavigateTab: (index) => setState(() => _selectedIndex = index),
            onSelectCategory: _openExploreWithCategory,
            onOpenLogin: () => _openAuthRoute('/login'),
            onEditProfile: _openEditProfile,
            onOpenAbout: _openAboutScreen,
          ),
          _ExploreTab(
            selectedCategory: _exploreCategory,
            onCategoryChanged: (cat) => setState(() => _exploreCategory = cat),
          ),
          _CategoriesTab(onSelectCategory: _openExploreWithCategory),
          _ProfileTab(
            currentUser: _currentUser,
            onOpenLogin: () => _openAuthRoute('/login'),
            onOpenRegister: () => _openAuthRoute('/register'),
            onEditProfile: _openEditProfile,
            onSignOut: () => _signOut(),
            onSignOutAll: () => _signOut(allDevices: true),
          ),
        ],
      ),
      bottomNavigationBar: NavigationBar(
        selectedIndex: _selectedIndex,
        backgroundColor: AppTheme.surface,
        indicatorColor: AppTheme.primarySoft,
        labelBehavior: NavigationDestinationLabelBehavior.alwaysShow,
        onDestinationSelected: (index) => setState(() => _selectedIndex = index),
        destinations: const [
          NavigationDestination(
            icon: Icon(Icons.home_outlined),
            selectedIcon: Icon(Icons.home_rounded, color: AppTheme.primary),
            label: 'Home',
          ),
          NavigationDestination(
            icon: Icon(Icons.dashboard_outlined),
            selectedIcon: Icon(Icons.dashboard_rounded, color: AppTheme.primary),
            label: 'Dashboard',
          ),
          NavigationDestination(
            icon: Icon(Icons.explore_outlined),
            selectedIcon: Icon(Icons.explore_rounded, color: AppTheme.primary),
            label: 'Explore',
          ),
          NavigationDestination(
            icon: Icon(Icons.grid_view_outlined),
            selectedIcon: Icon(Icons.grid_view_rounded, color: AppTheme.primary),
            label: 'Categories',
          ),
          NavigationDestination(
            icon: Icon(Icons.person_outline_rounded),
            selectedIcon: Icon(Icons.person_rounded, color: AppTheme.primary),
            label: 'Profile',
          ),
        ],
      ),
    );
  }
}

class _HomeTab extends StatelessWidget {
  final VoidCallback onExplore;
  final VoidCallback onDashboard;

  const _HomeTab({required this.onExplore, required this.onDashboard});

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
                  'INDIAN CULTURE & HERITAGE',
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
                'Weavora celebrates India’s handlooms, temples, stepwells, classical & folk arts, festivals, and indigenous culinary traditions.',
                style: TextStyle(
                  color: Colors.white.withValues(alpha: 0.92),
                  fontSize: 13.5,
                  height: 1.45,
                ),
              ),
              const SizedBox(height: 14),
              Wrap(
                spacing: 8,
                runSpacing: 8,
                children: [
                  FilledButton.icon(
                    style: FilledButton.styleFrom(
                      backgroundColor: Colors.white,
                      foregroundColor: AppTheme.primary,
                    ),
                    onPressed: onExplore,
                    icon: const Icon(Icons.explore_rounded, size: 18),
                    label: const Text('Explore Heritage'),
                  ),
                  OutlinedButton.icon(
                    style: OutlinedButton.styleFrom(
                      foregroundColor: Colors.white,
                      side: const BorderSide(color: Colors.white54),
                    ),
                    onPressed: onDashboard,
                    icon: const Icon(Icons.dashboard_rounded, size: 18),
                    label: const Text('Open Dashboard'),
                  ),
                ],
              ),
            ],
          ),
        ),
        const SizedBox(height: 16),
        const Row(
          children: [
            Expanded(child: _MetricTile(label: 'Continuity', value: '5,000+ Yrs', note: 'Living Indian traditions')),
            SizedBox(width: 12),
            Expanded(child: _MetricTile(label: 'Heritage Pillars', value: '5 Core', note: 'Crafts · Sites · Arts · Food')),
          ],
        ),
        const SizedBox(height: 18),
        const Text(
          'Why Indian Culture & Heritage Matter',
          style: TextStyle(
            fontSize: 16,
            fontWeight: FontWeight.w700,
            color: AppTheme.textPrimary,
          ),
        ),
        const SizedBox(height: 10),
        const WeavoraCard(
          title: '5,000+ Years of Living Continuity',
          subtitle: 'Ancient customs, Sangam & Vedic literature, and craft guilds practiced daily across India.',
          icon: Icons.account_balance_rounded,
          tag: 'Importance',
        ),
        const WeavoraCard(
          title: 'Unity in Cultural Diversity',
          subtitle: 'Regional languages, festivals like Pongal, Diwali & Onam, and Atithi Devo Bhava bind communities.',
          icon: Icons.volunteer_activism_rounded,
          iconColor: AppTheme.warning,
          iconBackground: AppTheme.warningSoft,
          tag: 'Traditions',
        ),
        const WeavoraCard(
          title: 'Ecological & Artisan Wisdom',
          subtitle: 'Stepwells, natural dyes, Yoga, Ayurveda, and handlooms sustain millions of livelihoods.',
          icon: Icons.music_note_rounded,
          iconColor: AppTheme.secondary,
          iconBackground: AppTheme.secondarySoft,
          tag: 'Heritage',
        ),
        const SizedBox(height: 8),
        OutlinedButton.icon(
          onPressed: () => Navigator.pushNamed(context, '/village-traditions'),
          icon: const Icon(Icons.cottage_rounded, size: 18),
          label: const Text('Explore Village Traditions & Rural Life'),
        ),
        const SizedBox(height: 8),
        OutlinedButton.icon(
          onPressed: () => Navigator.pushNamed(context, '/festivals'),
          icon: const Icon(Icons.celebration_rounded, size: 18),
          label: const Text('Explore Traditional Festivals'),
        ),
        const SizedBox(height: 8),
        OutlinedButton.icon(
          onPressed: () => Navigator.pushNamed(context, '/traditional-food'),
          icon: const Icon(Icons.restaurant_menu_rounded, size: 18),
          label: const Text('Explore Traditional Food & Recipes'),
        ),
        const SizedBox(height: 8),
        OutlinedButton.icon(
          onPressed: () => Navigator.pushNamed(context, '/arts-crafts'),
          icon: const Icon(Icons.palette_rounded, size: 18),
          label: const Text('Explore Traditional Arts & Crafts'),
        ),
        const SizedBox(height: 8),
        OutlinedButton.icon(
          onPressed: () => Navigator.pushNamed(context, '/historical-places'),
          icon: const Icon(Icons.account_balance_rounded, size: 18),
          label: const Text('Explore Historical Places & Temples'),
        ),
      ],
    );
  }
}

class _DashboardTab extends StatelessWidget {
  final UserModel? currentUser;
  final ValueChanged<int> onNavigateTab;
  final ValueChanged<String> onSelectCategory;
  final VoidCallback onOpenLogin;
  final VoidCallback onEditProfile;
  final VoidCallback onOpenAbout;

  const _DashboardTab({
    required this.currentUser,
    required this.onNavigateTab,
    required this.onSelectCategory,
    required this.onOpenLogin,
    required this.onEditProfile,
    required this.onOpenAbout,
  });

  @override
  Widget build(BuildContext context) {
    const categories = [
      ('Crafts', 'Handloom & Textiles', Icons.texture_rounded),
      ('Sites', 'Sacred Sites', Icons.temple_hindu_rounded),
      ('Folk Arts', 'Folk Arts', Icons.music_note_rounded),
      ('Culinary', 'Culinary Roots', Icons.restaurant_rounded),
    ];

    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        Card(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    CircleAvatar(
                      radius: 24,
                      backgroundColor: AppTheme.primarySoft,
                      child: Icon(
                        currentUser != null ? Icons.verified_user_rounded : Icons.person_outline_rounded,
                        color: AppTheme.primary,
                      ),
                    ),
                    const SizedBox(width: 12),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            currentUser != null ? 'Welcome, ${currentUser!.fullName}' : 'Weavora Dashboard',
                            style: const TextStyle(
                              fontSize: 16,
                              fontWeight: FontWeight.w800,
                              color: AppTheme.textPrimary,
                            ),
                          ),
                          const SizedBox(height: 2),
                          Text(
                            currentUser != null
                                ? '${currentUser!.region.isNotEmpty ? currentUser!.region : "Global"} · ${currentUser!.interest}'
                                : 'Sign in to personalize your archive and curator profile.',
                            style: const TextStyle(fontSize: 12.5, color: AppTheme.textMuted),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
                const SizedBox(height: 12),
                Wrap(
                  spacing: 8,
                  runSpacing: 8,
                  children: [
                    ElevatedButton.icon(
                      onPressed: currentUser != null ? onEditProfile : onOpenLogin,
                      icon: Icon(currentUser != null ? Icons.edit_rounded : Icons.login_rounded, size: 17),
                      label: Text(currentUser != null ? 'Edit Profile' : 'Sign In'),
                    ),
                    OutlinedButton.icon(
                      onPressed: () => onNavigateTab(2),
                      icon: const Icon(Icons.explore_rounded, size: 17),
                      label: const Text('Explore'),
                    ),
                    OutlinedButton.icon(
                      onPressed: () => Navigator.pushNamed(context, '/village-traditions'),
                      icon: const Icon(Icons.cottage_rounded, size: 17),
                      label: const Text('Villages'),
                    ),
                    OutlinedButton.icon(
                      onPressed: () => Navigator.pushNamed(context, '/festivals'),
                      icon: const Icon(Icons.celebration_rounded, size: 17),
                      label: const Text('Festivals'),
                    ),
                    OutlinedButton.icon(
                      onPressed: () => Navigator.pushNamed(context, '/traditional-food'),
                      icon: const Icon(Icons.restaurant_menu_rounded, size: 17),
                      label: const Text('Food'),
                    ),
                    OutlinedButton.icon(
                      onPressed: () => Navigator.pushNamed(context, '/arts-crafts'),
                      icon: const Icon(Icons.palette_rounded, size: 17),
                      label: const Text('Arts & Crafts'),
                    ),
                    OutlinedButton.icon(
                      onPressed: () => Navigator.pushNamed(context, '/historical-places'),
                      icon: const Icon(Icons.account_balance_rounded, size: 17),
                      label: const Text('Places'),
                    ),
                    OutlinedButton.icon(
                      onPressed: onOpenAbout,
                      icon: const Icon(Icons.info_outline_rounded, size: 17),
                      label: const Text('About'),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 14),
        const Row(
          children: [
            Expanded(child: _MetricTile(label: 'Stories', value: '55', note: 'Archive entries')),
            SizedBox(width: 12),
            Expanded(child: _MetricTile(label: 'Categories', value: '4', note: 'Heritage pillars')),
          ],
        ),
        const SizedBox(height: 18),
        const Text(
          'Categories',
          style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
        ),
        const SizedBox(height: 8),
        Wrap(
          spacing: 8,
          runSpacing: 8,
          children: categories
              .map(
                (cat) => ActionChip(
                  avatar: Icon(cat.$3, size: 18, color: AppTheme.primary),
                  label: Text(cat.$2),
                  onPressed: () => onSelectCategory(cat.$1),
                ),
              )
              .toList(),
        ),
        const SizedBox(height: 18),
        const Text(
          'Featured Content',
          style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
        ),
        const SizedBox(height: 10),
        const WeavoraCard(
          title: 'Kanchipuram Silk Weaving',
          subtitle: 'Pure mulberry silk and zari weaving traditions preserved across artisan guilds.',
          icon: Icons.texture_rounded,
          tag: 'Crafts',
        ),
        const WeavoraCard(
          title: 'Stepwells & Stone Heritage',
          subtitle: 'Architectural water sanctuaries showcasing intricate geometric craftsmanship.',
          icon: Icons.account_balance_rounded,
          iconColor: AppTheme.warning,
          iconBackground: AppTheme.warningSoft,
          tag: 'Sites',
        ),
      ],
    );
  }
}

class _ExploreTab extends StatelessWidget {
  final String selectedCategory;
  final ValueChanged<String> onCategoryChanged;

  const _ExploreTab({
    required this.selectedCategory,
    required this.onCategoryChanged,
  });

  static const _filters = ['All', 'Crafts', 'Sites', 'Folk Arts', 'Traditions', 'Culinary'];

  static const _stories = [
    (
      title: 'Kanchipuram & Banarasi Handloom Weaving',
      category: 'Crafts',
      subtitle: 'Mulberry silk and zari borders woven on pit looms · Importance: Sustains artisan guilds and GI heritage.',
      icon: Icons.texture_rounded,
    ),
    (
      title: 'Chola Temples & Rani ki Vav Stepwells',
      category: 'Sites',
      subtitle: '11th-century granite temples and seven-storey water sanctuaries · Importance: Ancient ecological engineering.',
      icon: Icons.account_balance_rounded,
    ),
    (
      title: 'Bharatanatyam, Classical Ragas & Folk Dances',
      category: 'Folk Arts',
      subtitle: 'Natya Shastra traditions passed via Guru-Shishya Parampara · Importance: Preserves poetry and regional identity.',
      icon: Icons.music_note_rounded,
    ),
    (
      title: 'Pongal, Diwali & Living Indian Customs',
      category: 'Traditions',
      subtitle: 'Harvest gratitude, rice-flour kolam floor art, and Atithi Devo Bhava · Importance: Strengthens social harmony.',
      icon: Icons.celebration_rounded,
    ),
    (
      title: 'Heirloom Millets, Spices & Ayurvedic Cuisine',
      category: 'Culinary',
      subtitle: 'Indigenous grains and banana-leaf Sadya balancing six tastes · Importance: Protects crop biodiversity.',
      icon: Icons.restaurant_rounded,
    ),
  ];

  @override
  Widget build(BuildContext context) {
    final visible = selectedCategory == 'All'
        ? _stories
        : _stories.where((item) => item.category == selectedCategory).toList();

    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          child: Row(
            children: _filters.map((filter) {
              final active = filter == selectedCategory;
              return Padding(
                padding: const EdgeInsets.only(right: 8),
                child: ChoiceChip(
                  label: Text(filter),
                  selected: active,
                  onSelected: (_) => onCategoryChanged(filter),
                ),
              );
            }).toList(),
          ),
        ),
        const SizedBox(height: 14),
        ...visible.map(
          (story) => WeavoraCard(
            title: story.title,
            subtitle: story.subtitle,
            icon: story.icon,
            tag: story.category,
          ),
        ),
      ],
    );
  }
}

class _CategoriesTab extends StatelessWidget {
  final ValueChanged<String> onSelectCategory;

  const _CategoriesTab({required this.onSelectCategory});

  @override
  Widget build(BuildContext context) {
    const items = [
      ('Crafts', 'Handloom & Textiles', 'Woven textiles, ikat, pottery, and regional craft lineages.', Icons.texture_rounded),
      ('Sites', 'Monuments & Sacred Sites', 'Temples, stepwells, forts, and stone conservation stories.', Icons.temple_hindu_rounded),
      ('Folk Arts', 'Festivals & Folk Arts', 'Seasonal celebrations, classical rhythms, and oral folklore.', Icons.theater_comedy_rounded),
      ('Culinary', 'Culinary & Regional Roots', 'Heirloom recipes, indigenous ingredients, and traditions.', Icons.restaurant_menu_rounded),
    ];

    return ListView(
      padding: const EdgeInsets.all(16),
      children: items
          .map(
            (item) => InkWell(
              borderRadius: BorderRadius.circular(14),
              onTap: () => onSelectCategory(item.$1),
              child: WeavoraCard(
                title: item.$2,
                subtitle: item.$3,
                icon: item.$4,
                tag: 'Explore →',
              ),
            ),
          )
          .toList(),
    );
  }
}

class _ProfileTab extends StatelessWidget {
  final UserModel? currentUser;
  final VoidCallback onOpenLogin;
  final VoidCallback onOpenRegister;
  final VoidCallback onEditProfile;
  final VoidCallback onSignOut;
  final VoidCallback onSignOutAll;

  const _ProfileTab({
    required this.currentUser,
    required this.onOpenLogin,
    required this.onOpenRegister,
    required this.onEditProfile,
    required this.onSignOut,
    required this.onSignOutAll,
  });

  @override
  Widget build(BuildContext context) {
    if (currentUser != null) {
      return ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Card(
            child: Padding(
              padding: const EdgeInsets.all(18),
              child: Row(
                children: [
                  const CircleAvatar(
                    radius: 26,
                    backgroundColor: AppTheme.primarySoft,
                    child: Icon(Icons.verified_user_rounded, color: AppTheme.primary, size: 28),
                  ),
                  const SizedBox(width: 14),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          currentUser!.fullName,
                          style: const TextStyle(
                            fontSize: 16,
                            fontWeight: FontWeight.w700,
                            color: AppTheme.textPrimary,
                          ),
                        ),
                        const SizedBox(height: 2),
                        Text(
                          '${currentUser!.username.isNotEmpty ? "@${currentUser!.username} · " : ""}${currentUser!.email}',
                          style: const TextStyle(fontSize: 13, color: AppTheme.textMuted),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ),
          ),
          const SizedBox(height: 14),
          WeavoraCard(
            title: 'Account Details',
            subtitle:
                'Phone: ${currentUser!.phone.isNotEmpty ? currentUser!.phone : "Not set"}\n'
                'Region: ${currentUser!.region.isNotEmpty ? currentUser!.region : "Not set"}\n'
                'Interest: ${currentUser!.interest}',
            icon: Icons.badge_rounded,
            tag: currentUser!.role,
          ),
          if (currentUser!.bio.isNotEmpty)
            WeavoraCard(
              title: 'Cultural Bio',
              subtitle: currentUser!.bio,
              icon: Icons.auto_stories_rounded,
              iconColor: AppTheme.secondary,
              iconBackground: AppTheme.secondarySoft,
            ),
          const SizedBox(height: 8),
          ElevatedButton.icon(
            onPressed: onEditProfile,
            icon: const Icon(Icons.edit_rounded, size: 18),
            label: const Text('Edit Account Information'),
          ),
          const SizedBox(height: 8),
          OutlinedButton.icon(
            onPressed: onSignOut,
            icon: const Icon(Icons.logout_rounded, size: 18),
            label: const Text('Logout Current Session'),
          ),
          const SizedBox(height: 8),
          OutlinedButton.icon(
            onPressed: onSignOutAll,
            icon: const Icon(Icons.devices_other_rounded, size: 18),
            label: const Text('Logout All Devices'),
          ),
        ],
      );
    }

    return ListView(
      padding: const EdgeInsets.all(16),
      children: [
        Card(
          child: Padding(
            padding: const EdgeInsets.all(18),
            child: Row(
              children: [
                const CircleAvatar(
                  radius: 26,
                  backgroundColor: AppTheme.primarySoft,
                  child: Icon(Icons.person_rounded, color: AppTheme.primary, size: 28),
                ),
                const SizedBox(width: 14),
                const Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        'Community Curator',
                        style: TextStyle(fontSize: 16, fontWeight: FontWeight.w700, color: AppTheme.textPrimary),
                      ),
                      SizedBox(height: 2),
                      Text(
                        'Sign in to save heritage collections and submit stories.',
                        style: TextStyle(fontSize: 13, color: AppTheme.textMuted),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 14),
        const WeavoraCard(
          title: 'Saved Heritage Stories',
          subtitle: 'Keep track of crafts, landmarks, and cultural records you follow.',
          icon: Icons.bookmark_rounded,
          tag: 'Curator',
        ),
        const SizedBox(height: 8),
        ElevatedButton.icon(
          onPressed: onOpenLogin,
          icon: const Icon(Icons.login_rounded, size: 18),
          label: const Text('Sign In'),
        ),
        const SizedBox(height: 8),
        OutlinedButton.icon(
          onPressed: onOpenRegister,
          icon: const Icon(Icons.person_add_alt_1_rounded, size: 18),
          label: const Text('Create New Account'),
        ),
      ],
    );
  }
}

class _AboutTab extends StatelessWidget {
  const _AboutTab();

  @override
  Widget build(BuildContext context) {
    return ListView(
      padding: const EdgeInsets.all(16),
      children: const [
        Card(
          child: Padding(
            padding: EdgeInsets.all(18),
            child: Row(
              children: [
                WeavoraLogo(size: 48),
                SizedBox(width: 14),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        AppConfig.appFullName,
                        style: TextStyle(fontSize: 16, fontWeight: FontWeight.w800, color: AppTheme.textPrimary),
                      ),
                      SizedBox(height: 4),
                      Text(
                        AppConfig.appTagline,
                        style: TextStyle(fontSize: 13, color: AppTheme.textMuted),
                      ),
                    ],
                  ),
                ),
              ],
            ),
          ),
        ),
        SizedBox(height: 14),
        WeavoraCard(
          title: 'Culture & Heritage Mission',
          subtitle: 'Dedicated to preserving living traditions, artisan crafts, and regional memory.',
          icon: Icons.public_rounded,
          tag: 'Mission',
        ),
        WeavoraCard(
          title: 'Cross-Platform Architecture',
          subtitle: 'React Web, Node.js Express API, SQL Database, and Flutter Mobile Client.',
          icon: Icons.layers_rounded,
          iconColor: AppTheme.secondary,
          iconBackground: AppTheme.secondarySoft,
          tag: 'Platform',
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
