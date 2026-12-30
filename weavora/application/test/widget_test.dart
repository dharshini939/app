import 'package:flutter_test/flutter_test.dart';
import 'package:weavora_app/app.dart';

void main() {
  testWidgets('WeavoraApp renders Culture & Heritage home screen', (tester) async {
    await tester.pumpWidget(const WeavoraApp());
    expect(find.text('Weavora'), findsOneWidget);
    expect(find.text('Weaving Living Heritage'), findsOneWidget);
    expect(find.text('Our Culture & Heritage Purpose'), findsOneWidget);
    expect(find.text('Home'), findsOneWidget);
    expect(find.text('Collections'), findsOneWidget);
  });
}
