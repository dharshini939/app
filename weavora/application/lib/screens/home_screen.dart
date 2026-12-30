import 'package:flutter/material.dart';
import '../widgets/weavora_card.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Weavora')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          const WeavoraCard(
            title: 'Phase 1 Project Setup',
            subtitle: 'Frontend, Backend, Database, and Application layers initialized.',
          ),
          const WeavoraCard(
            title: 'API Integration',
            subtitle: 'Connects to /api/health and /api/auth endpoints.',
          ),
          const SizedBox(height: 12),
          ElevatedButton(
            onPressed: () => Navigator.pushNamed(context, '/login'),
            child: const Text('Go to Sign In'),
          ),
        ],
      ),
    );
  }
}
