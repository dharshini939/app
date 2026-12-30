import 'package:flutter/material.dart';
import '../core/theme/app_theme.dart';

/// Brand emblem matching the Weavora web gradient mark.
class WeavoraLogo extends StatelessWidget {
  final double size;

  const WeavoraLogo({super.key, this.size = 36});

  @override
  Widget build(BuildContext context) {
    return Container(
      width: size,
      height: size,
      decoration: BoxDecoration(
        borderRadius: BorderRadius.circular(size * 0.28),
        gradient: const LinearGradient(
          colors: [AppTheme.primary, AppTheme.secondary],
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
        ),
      ),
      alignment: Alignment.center,
      child: Text(
        'W',
        style: TextStyle(
          color: Colors.white,
          fontWeight: FontWeight.w800,
          fontSize: size * 0.52,
        ),
      ),
    );
  }
}
