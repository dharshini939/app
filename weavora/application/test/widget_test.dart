import 'package:flutter_test/flutter_test.dart';
import 'package:weavora_app/app.dart';

void main() {
  testWidgets('WeavoraApp renders 5-section navigation and Culture & Heritage home', (tester) async {
    await tester.pumpWidget(const WeavoraApp());
    expect(find.text('Weavora'), findsOneWidget);
    expect(find.text('Weaving Living Heritage'), findsOneWidget);
    expect(find.text('Home'), findsOneWidget);
    expect(find.text('Explore'), findsOneWidget);
    expect(find.text('Categories'), findsOneWidget);
    expect(find.text('Profile'), findsOneWidget);
    expect(find.text('About'), findsOneWidget);
  });
}
