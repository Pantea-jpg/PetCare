// هر تابع اعتبارسنجی: اگه مقدار درست بود undefined برمی‌گردونه،
// اگه غلط بود، متن خطایی که باید زیر فیلد نشون داده بشه.

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const PASSWORD_MIN_LENGTH = 8;

export function validateName(name: string): string | undefined {
  const value = name.trim();
  if (!value) return "Please enter your name.";
  if (value.length < 2) return "Name must be at least 2 characters.";
  if (value.length > 50) return "Name must be 50 characters or less.";
  return undefined;
}

export function validateEmail(email: string): string | undefined {
  const value = email.trim();
  if (!value) return "Please enter your email.";
  if (!EMAIL_PATTERN.test(value)) return "Please enter a valid email address.";
  return undefined;
}

// برای صفحه‌ی Login: فقط چک می‌کنیم خالی نباشه
// (قوانین رمز رو اینجا چک نمی‌کنیم، چون شاید کاربر قبلاً با قوانین دیگه‌ای ثبت‌نام کرده باشه)
export function validateLoginPassword(password: string): string | undefined {
  if (!password) return "Please enter your password.";
  return undefined;
}

// برای صفحه‌ی Register: رمز باید قوی باشه
export function validateNewPassword(password: string): string | undefined {
  if (!password) return "Please choose a password.";
  if (password.length < PASSWORD_MIN_LENGTH) {
    return `Password must be at least ${PASSWORD_MIN_LENGTH} characters.`;
  }
  if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) {
    return "Password must include at least one letter and one number.";
  }
  return undefined;
}

export function validatePasswordConfirm(
  password: string,
  confirm: string,
): string | undefined {
  if (!confirm) return "Please repeat your password.";
  if (password !== confirm) return "Passwords do not match.";
  return undefined;
}
