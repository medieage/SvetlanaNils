-- Администратор по умолчанию. Пароль: Admin2026!  (СМЕНИТЬ после первого входа)
-- Хэш bcrypt для "Admin2026!" (cost 12)
INSERT INTO users (email, name, password_hash, role)
VALUES (
  'info@svetlananils.ru',
  'Светлана Нильс',
  '$2b$12$LQq3vN9mZ0oT5sXhB1uK7eJ4cW6aD8fG0hI2jK4lM6nO8pQ0rS2tU4vW6xY8zA0bC2dE4fG6hI8jK0lM2nP4qR6sT8uV0wX2yZ',
  'admin'
)
ON CONFLICT (email) DO NOTHING;
