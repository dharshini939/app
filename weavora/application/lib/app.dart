import 'package:flutter/material.dart';
import 'core/config/app_config.dart';
import 'core/theme/app_theme.dart';
import 'screens/arts_crafts_screen.dart';
import 'screens/festivals_screen.dart';
import 'screens/historical_places_screen.dart';
import 'screens/home_screen.dart';
import 'screens/login_screen.dart';
import 'screens/register_screen.dart';
import 'screens/traditional_food_screen.dart';
import 'screens/village_traditions_screen.dart';

class WeavoraApp extends StatelessWidget {
  const WeavoraApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: AppConfig.appFullName,
      debugShowCheckedModeBanner: false,
      theme: AppTheme.light,
      initialRoute: '/',
      routes: {
        '/': (_) => const HomeScreen(),
        '/login': (_) => const LoginScreen(),
        '/register': (_) => const RegisterScreen(),
        '/village-traditions': (_) => const VillageTraditionsScreen(),
        '/festivals': (_) => const FestivalsScreen(),
        '/traditional-food': (_) => const TraditionalFoodScreen(),
        '/arts-crafts': (_) => const ArtsCraftsScreen(),
        '/historical-places': (_) => const HistoricalPlacesScreen(),
      },
    );
  }
}
