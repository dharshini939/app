import 'package:flutter_test/flutter_test.dart';
import 'package:weavora_app/app.dart';

void main() {
  testWidgets('WeavoraApp renders Phase 1 home screen', (tester) async {
    await tester.pumpWidget(const WeavoraApp());
    expect(find.text('Weavora'), findsOneWidget);
    expect(find.text('Phase 1 Project Setup'), findsOneWidget);
  });
}
