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
    return _decodeResponse(response);
  }

  Future<Map<String, dynamic>> fetchDashboard({String? token}) async {
    final uri = Uri.parse('${AppConfig.apiBaseUrl}/dashboard');
    final response = await _client.get(
      uri,
      headers: token != null ? {'Authorization': 'Bearer $token'} : {},
    );
    return _decodeResponse(response);
  }

  Future<Map<String, dynamic>> fetchHeritageEntries({String category = 'All', String query = ''}) async {
    final uri = Uri.parse('${AppConfig.apiBaseUrl}/heritage').replace(
      queryParameters: {
        if (category != 'All') 'category': category,
        if (query.trim().isNotEmpty) 'q': query.trim(),
      },
    );
    final response = await _client.get(uri);
    return _decodeResponse(response);
  }

  Future<Map<String, dynamic>> fetchVillageTraditions({String pillar = 'All', String query = ''}) async {
    final uri = Uri.parse('${AppConfig.apiBaseUrl}/village-traditions').replace(
      queryParameters: {
        if (pillar != 'All') 'pillar': pillar,
        if (query.trim().isNotEmpty) 'q': query.trim(),
      },
    );
    final response = await _client.get(uri);
    return _decodeResponse(response);
  }

  Future<Map<String, dynamic>> fetchFestivals({String season = 'All', String query = ''}) async {
    final uri = Uri.parse('${AppConfig.apiBaseUrl}/festivals').replace(
      queryParameters: {
        if (season != 'All') 'season': season,
        if (query.trim().isNotEmpty) 'q': query.trim(),
      },
    );
    final response = await _client.get(uri);
    return _decodeResponse(response);
  }

  Future<Map<String, dynamic>> fetchTraditionalFoods({String region = 'All', String query = ''}) async {
    final uri = Uri.parse('${AppConfig.apiBaseUrl}/foods').replace(
      queryParameters: {
        if (region != 'All') 'region': region,
        if (query.trim().isNotEmpty) 'q': query.trim(),
      },
    );
    final response = await _client.get(uri);
    return _decodeResponse(response);
  }

  Future<Map<String, dynamic>> fetchArtsCrafts({String discipline = 'All', String query = ''}) async {
    final uri = Uri.parse('${AppConfig.apiBaseUrl}/arts-crafts').replace(
      queryParameters: {
        if (discipline != 'All') 'discipline': discipline,
        if (query.trim().isNotEmpty) 'q': query.trim(),
      },
    );
    final response = await _client.get(uri);
    return _decodeResponse(response);
  }

  Future<Map<String, dynamic>> fetchHistoricalPlaces({String placeType = 'All', String query = ''}) async {
    final uri = Uri.parse('${AppConfig.apiBaseUrl}/historical-places').replace(
      queryParameters: {
        if (placeType != 'All') 'type': placeType,
        if (query.trim().isNotEmpty) 'q': query.trim(),
      },
    );
    final response = await _client.get(uri);
    return _decodeResponse(response);
  }

  Future<Map<String, dynamic>> register({
    required String fullName,
    required String username,
    required String email,
    String phone = '',
    required String region,
    required String interest,
    required String password,
    required String confirmPassword,
  }) async {
    final uri = Uri.parse('${AppConfig.apiBaseUrl}/auth/register');
    final response = await _client.post(
      uri,
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({
        'fullName': fullName,
        'username': username,
        'email': email,
        'phone': phone,
        'region': region,
        'interest': interest,
        'password': password,
        'confirmPassword': confirmPassword,
      }),
    );
    return _decodeResponse(response);
  }

  Future<Map<String, dynamic>> login({
    required String identifier,
    required String password,
    bool rememberMe = false,
  }) async {
    final uri = Uri.parse('${AppConfig.apiBaseUrl}/auth/login');
    final response = await _client.post(
      uri,
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({
        'identifier': identifier,
        'password': password,
        'rememberMe': rememberMe,
      }),
    );
    return _decodeResponse(response);
  }

  Future<Map<String, dynamic>> fetchCurrentUser(String token) async {
    final uri = Uri.parse('${AppConfig.apiBaseUrl}/auth/me');
    final response = await _client.get(
      uri,
      headers: {'Authorization': 'Bearer $token'},
    );
    return _decodeResponse(response);
  }

  Future<Map<String, dynamic>> fetchProfile(String token) async {
    final uri = Uri.parse('${AppConfig.apiBaseUrl}/profile');
    final response = await _client.get(
      uri,
      headers: {'Authorization': 'Bearer $token'},
    );
    return _decodeResponse(response);
  }

  Future<Map<String, dynamic>> updateProfile({
    required String token,
    required String fullName,
    required String username,
    required String phone,
    required String region,
    required String interest,
    required String bio,
  }) async {
    final uri = Uri.parse('${AppConfig.apiBaseUrl}/profile');
    final response = await _client.put(
      uri,
      headers: {
        'Authorization': 'Bearer $token',
        'Content-Type': 'application/json',
      },
      body: jsonEncode({
        'fullName': fullName,
        'username': username,
        'phone': phone,
        'region': region,
        'interest': interest,
        'bio': bio,
      }),
    );
    return _decodeResponse(response);
  }

  Future<List<Map<String, dynamic>>> fetchSessions(String token) async {
    final uri = Uri.parse('${AppConfig.apiBaseUrl}/auth/sessions');
    final response = await _client.get(
      uri,
      headers: {'Authorization': 'Bearer $token'},
    );
    final payload = _decodeResponse(response);
    final rawList = payload['sessions'] as List<dynamic>? ?? [];
    return rawList.cast<Map<String, dynamic>>();
  }

  Future<Map<String, dynamic>> logout(String token, {String? sessionId}) async {
    final uri = Uri.parse('${AppConfig.apiBaseUrl}/auth/logout');
    final response = await _client.post(
      uri,
      headers: {
        'Authorization': 'Bearer $token',
        'Content-Type': 'application/json',
      },
      body: jsonEncode(sessionId != null ? {'sessionId': sessionId} : {}),
    );
    return _decodeResponse(response);
  }

  Future<Map<String, dynamic>> logoutAll(String token) async {
    final uri = Uri.parse('${AppConfig.apiBaseUrl}/auth/logout-all');
    final response = await _client.post(
      uri,
      headers: {'Authorization': 'Bearer $token'},
    );
    return _decodeResponse(response);
  }

  Map<String, dynamic> _decodeResponse(http.Response response) {
    final body = response.body.isNotEmpty
        ? jsonDecode(response.body) as Map<String, dynamic>
        : <String, dynamic>{};

    if (response.statusCode < 200 || response.statusCode >= 300) {
      throw Exception(body['message'] ?? 'Request failed (${response.statusCode})');
    }
    return body;
  }
}
