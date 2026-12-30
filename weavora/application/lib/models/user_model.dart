class UserModel {
  final int id;
  final String fullName;
  final String username;
  final String email;
  final String phone;
  final String region;
  final String interest;
  final String bio;
  final String role;

  const UserModel({
    required this.id,
    required this.fullName,
    this.username = '',
    required this.email,
    this.phone = '',
    this.region = '',
    this.interest = 'Handloom & Crafts',
    this.bio = '',
    required this.role,
  });

  factory UserModel.fromJson(Map<String, dynamic> json) {
    return UserModel(
      id: json['id'] as int,
      fullName: json['fullName'] as String,
      username: (json['username'] as String?) ?? '',
      email: json['email'] as String,
      phone: (json['phone'] as String?) ?? '',
      region: (json['region'] as String?) ?? '',
      interest: (json['interest'] as String?) ?? 'Handloom & Crafts',
      bio: (json['bio'] as String?) ?? '',
      role: (json['role'] as String?) ?? 'member',
    );
  }
}
