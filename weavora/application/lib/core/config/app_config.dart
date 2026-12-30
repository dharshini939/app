/// Runtime configuration for the Weavora application.
class AppConfig {
  static const String appName = 'Weavora';
  static const String apiBaseUrl = String.fromEnvironment(
    'WEAVORA_API_BASE_URL',
    defaultValue: 'http://10.0.2.2:5000/api',
  );
}
