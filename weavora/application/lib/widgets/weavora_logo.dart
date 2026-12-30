import 'package:flutter/material.dart';

/// Signature Weavora emblem matching the web SVG and PNG app icons.
class WeavoraLogo extends StatelessWidget {
  final double size;

  const WeavoraLogo({super.key, this.size = 36});

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      width: size,
      height: size,
      child: CustomPaint(painter: _WeavoraBrandPainter()),
    );
  }
}

class _WeavoraBrandPainter extends CustomPainter {
  @override
  void paint(Canvas canvas, Size size) {
    final s = size.width / 120.0;
    final rect = Rect.fromLTWH(0, 0, size.width, size.height);
    final rrect = RRect.fromRectAndRadius(rect, Radius.circular(28 * s));

    final bgPaint = Paint()
      ..shader = const LinearGradient(
        colors: [Color(0xFF1E1B4B), Color(0xFF4F46E5), Color(0xFF0EA5E9)],
        stops: [0.0, 0.52, 1.0],
        begin: Alignment.topLeft,
        end: Alignment.bottomRight,
      ).createShader(rect);
    canvas.drawRRect(rrect, bgPaint);

    final ringPaint = Paint()
      ..color = const Color(0x2EFFFFFF)
      ..style = PaintingStyle.stroke
      ..strokeWidth = 2.0 * s;
    canvas.drawCircle(Offset(60 * s, 60 * s), 42 * s, ringPaint);

    final wPath = Path()
      ..moveTo(27 * s, 39 * s)
      ..lineTo(43.5 * s, 81 * s)
      ..lineTo(60 * s, 46 * s)
      ..lineTo(76.5 * s, 81 * s)
      ..lineTo(93 * s, 39 * s);
    final wPaint = Paint()
      ..color = Colors.white
      ..style = PaintingStyle.stroke
      ..strokeWidth = 8.5 * s
      ..strokeCap = StrokeCap.round
      ..strokeJoin = StrokeJoin.round;
    canvas.drawPath(wPath, wPaint);

    final wavePath = Path()
      ..moveTo(36 * s, 62 * s)
      ..cubicTo(47 * s, 76 * s, 54 * s, 76 * s, 60 * s, 63 * s)
      ..cubicTo(66 * s, 50 * s, 73 * s, 50 * s, 84 * s, 62 * s);
    final wavePaint = Paint()
      ..shader = const LinearGradient(
        colors: [Color(0xFFFDE68A), Color(0xFFF59E0B)],
        begin: Alignment.topLeft,
        end: Alignment.bottomRight,
      ).createShader(Rect.fromLTWH(34 * s, 38 * s, 52 * s, 44 * s))
      ..style = PaintingStyle.stroke
      ..strokeWidth = 4.5 * s
      ..strokeCap = StrokeCap.round;
    canvas.drawPath(wavePath, wavePaint);

    final diamond = Path()
      ..moveTo(60 * s, 25 * s)
      ..lineTo(65 * s, 30 * s)
      ..lineTo(60 * s, 35 * s)
      ..lineTo(55 * s, 30 * s)
      ..close();
    canvas.drawPath(diamond, Paint()..color = const Color(0xFFFDE68A));
  }

  @override
  bool shouldRepaint(covariant CustomPainter oldDelegate) => false;
}
