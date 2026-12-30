import 'package:flutter_test/flutter_test.dart';
import 'package:weavora_app/app.dart';

void main() {
  testWidgets('WeavoraApp renders Phase 2 home screen and navigation', (tester) async {
    await tester.pumpWidget(const WeavoraApp());
    expect(find.text('Weavora'), findsOneWidget);
    expect(find.text('Connected Workspace Platform'), findsOneWidget);
    expect(find.text('Overview'), findsOneWidget);
    expect(find.text('Workspaces'), findsOneWidget);
  });
}
