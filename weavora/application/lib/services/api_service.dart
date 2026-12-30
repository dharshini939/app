import 'dart:convert';
import 'package:http/http.dart' as http;
import '../core/config/app_config.dart';

/// HTTP client connecting the Weavora mobile/desktop app to the backend API.
class ApiService {
  final http.Client _client;

  ApiService({http.Client? client}) : _client = client ?? http.Client();

  Future<Map<String, dynamic>> checkHealth() async {
    final uri = Uri.parse('${AppConfig.apiBaseUrl}/health');
    final response = await _client.get(uri);
    if (response.statusCode != 200) {
      throw Exception('Health check failed: ${response.statusCode}');
    }
    return jsonDecode(response.body) as Map<String, dynamic>;
  }
}
