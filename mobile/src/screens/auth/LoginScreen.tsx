import { useRef, useState } from "react";
import { StyleSheet, Text, type TextInputInstance } from "react-native";
import type { AuthScreenProps } from "../../navigation/types";
import { signIn } from "../../services/auth.service";
import { validateEmail, validateLoginPassword } from "../../utils/validation";
import AuthLayout from "../../components/auth/AuthLayout";
import TextField from "../../components/ui/TextField";
import Button from "../../components/ui/Button";
import FormMessage from "../../components/ui/FormMessage";
import { colors } from "../../theme";

export default function LoginScreen({ navigation }: AuthScreenProps<"Login">) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false); // آیا کاربر حداقل یه بار دکمه رو زده؟
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null); // خطای کلی (از Supabase)

  const passwordRef = useRef<TextInputInstance>(null);

  // خطاها هر بار از روی مقدار فعلی فیلدها حساب می‌شن.
  // ولی فقط بعد از اولین تلاش نشونشون می‌دیم، که کاربر هنوز چیزی ننوشته صفحه پر از قرمز نشه.
  const errors = {
    email: validateEmail(email),
    password: validateLoginPassword(password),
  };
  const hasErrors = Object.values(errors).some(Boolean);

  const handleLogin = async () => {
    setSubmitted(true);
    setFormError(null);
    if (hasErrors) return; // تا وقتی فیلدها درست نشدن، درخواست نفرست

    setLoading(true);
    const { error } = await signIn(email, password);
    setLoading(false);

    if (error) {
      setFormError(error);
    }
    // اگه موفق بود کاری نمی‌کنیم: AuthContext باخبر می‌شه و RootNavigator خودش می‌ره سراغ تب‌ها
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to see how your pets are doing."
      footer={
        <>
          <Text style={styles.footerText}>Don't have an account?</Text>
          <Button title="Sign up" variant="ghost" onPress={() => navigation.navigate("Register")} />
        </>
      }
    >
      {formError && <FormMessage type="error" message={formError} />}

      <TextField
        label="Email"
        icon="mail-outline"
        placeholder="you@example.com"
        value={email}
        onChangeText={(text) => {
          setEmail(text);
          setFormError(null);
        }}
        error={submitted ? errors.email : undefined}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        textContentType="emailAddress"
        returnKeyType="next"
        submitBehavior="submit" // با زدن «بعدی» کیبورد بسته نشه
        onSubmitEditing={() => passwordRef.current?.focus()}
      />

      <TextField
        ref={passwordRef}
        label="Password"
        icon="lock-closed-outline"
        placeholder="Your password"
        value={password}
        onChangeText={(text) => {
          setPassword(text);
          setFormError(null);
        }}
        error={submitted ? errors.password : undefined}
        secureTextEntry
        autoCapitalize="none"
        autoComplete="current-password"
        textContentType="password"
        returnKeyType="go"
        onSubmitEditing={handleLogin}
      />

      <Button title="Log in" onPress={handleLogin} loading={loading} />
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  footerText: {
    fontSize: 14,
    color: colors.textMuted,
  },
});
