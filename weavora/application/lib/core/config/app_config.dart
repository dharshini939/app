/// Runtime and branding configuration for the Weavora application.
class AppConfig {
  static const String appName = 'Weavora';
  static const String appFullName = 'Weavora — Living Culture & Heritage';
  static const String appTagline =
      'Weaving living culture, crafts, and heritage into tomorrow.';
  static const String apiBaseUrl = String.fromEnvironment(
    'WEAVORA_API_BASE_URL',
    defaultValue: 'http://10.0.2.2:5000/api',
  );
}
