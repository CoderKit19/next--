// validators.js

// Проверяет, что значение не null, не undefined и не пустая строка
export const isNotNullOrEmpty = (value) => {
  return value != null && value !== "" && String(value).trim() !== "";
};

// Валидация email
export const isValidEmail = (email) => {
  if (!isNotNullOrEmpty(email)) return false;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(String(email).toLowerCase());
};

// Валидация пароля (минимум 6 символов)
export const isValidPassword = (password) => {
  return isNotNullOrEmpty(password) && password.length >= 6;
};

// Проверка, что строка — это число
export const isNumberString = (str) => {
  if (!isNotNullOrEmpty(str)) return false;
  return !isNaN(Number(str));
};

// Проверка, что строка имеет длину n
export const isLength = (str, n) => {
  if (!isNumberString(n) || n < 0) return false;
  return str.length === n;
};
