import 'package:flutter_test/flutter_test.dart';
import 'package:weavora_app/app.dart';

void main() {
  testWidgets('WeavoraApp renders Dashboard and 5-tab navigation', (tester) async {
    await tester.pumpWidget(const WeavoraApp());
    expect(find.text('Weavora'), findsOneWidget);
    expect(find.text('Weaving Living Heritage'), findsOneWidget);
    expect(find.text('Home'), findsOneWidget);
    expect(find.text('Dashboard'), findsOneWidget);
    expect(find.text('Explore'), findsOneWidget);
    expect(find.text('Categories'), findsOneWidget);
    expect(find.text('Profile'), findsOneWidget);
  });
}
