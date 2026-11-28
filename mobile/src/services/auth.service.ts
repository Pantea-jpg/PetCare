import { supabase } from "./supabase";
import { getAuthErrorMessage } from "../utils/authErrors";

// هر تابع یه آبجکت برمی‌گردونه که error داره:
//   error: null   → موفق بود
//   error: string → پیام قابل‌فهم برای نشون دادن به کاربر
type AuthResult = { error: string | null };

type SignUpResult = AuthResult & {
  // true یعنی حساب ساخته شد ولی کاربر باید اول ایمیلش رو تأیید کنه
  // (وقتی Confirm email توی Supabase روشنه، session ساخته نمی‌شه)
  needsEmailConfirmation: boolean;
};

export const signUp = async (
  name: string,
  email: string,
  password: string,
): Promise<SignUpResult> => {
  const { data, error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
    // اسم کاربر توی user_metadata ذخیره می‌شه؛ بعداً با user.user_metadata.name می‌خونیش
    options: { data: { name: name.trim() } },
  });

  if (error) {
    console.error("SignUp Error:", error.message);
    return { error: getAuthErrorMessage(error), needsEmailConfirmation: false };
  }

  // نکته‌ی امنیتی Supabase: اگه ایمیل قبلاً ثبت شده باشه و Confirm email روشن باشه،
  // خطا نمی‌ده (تا کسی نتونه بفهمه کدوم ایمیل‌ها حساب دارن)؛
  // فقط یه user با identities خالی برمی‌گردونه.
  if (data.user && data.user.identities?.length === 0) {
    return {
      error: "An account with this email already exists. Try logging in instead.",
      needsEmailConfirmation: false,
    };
  }

  return { error: null, needsEmailConfirmation: !data.session };
};

export const signIn = async (email: string, password: string): Promise<AuthResult> => {
  const { error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  if (error) {
    console.error("SignIn Error:", error.message);
    return { error: getAuthErrorMessage(error) };
  }

  // لازم نیست session رو برگردونیم: AuthContext خودش با onAuthStateChange باخبر می‌شه
  return { error: null };
};

export const signOut = async (): Promise<AuthResult> => {
  const { error } = await supabase.auth.signOut();

  if (error) {
    console.error("SignOut Error:", error.message);
    return { error: getAuthErrorMessage(error) };
  }

  return { error: null };
};
