import { useRef, useState } from "react";
import { StyleSheet, Text, type TextInputInstance } from "react-native";
import type { AuthScreenProps } from "../../navigation/types";
import { signUp } from "../../services/auth.service";
import {
  PASSWORD_MIN_LENGTH,
  validateEmail,
  validateName,
  validateNewPassword,
  validatePasswordConfirm,
} from "../../utils/validation";
import AuthLayout from "../../components/auth/AuthLayout";
import TextField from "../../components/ui/TextField";
import Button from "../../components/ui/Button";
import FormMessage from "../../components/ui/FormMessage";
import { colors } from "../../theme";

export default function RegisterScreen({ navigation }: AuthScreenProps<"Register">) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  // وقتی حساب ساخته شد ولی باید ایمیل تأیید بشه، اینجا ایمیل رو نگه می‌داریم
  const [confirmationSentTo, setConfirmationSentTo] = useState<string | null>(null);

  // برای اینکه با «بعدی» کیبورد بره فیلد بعدی
  const emailRef = useRef<TextInputInstance>(null);
  const passwordRef = useRef<TextInputInstance>(null);
  const confirmRef = useRef<TextInputInstance>(null);

  const errors = {
    name: validateName(name),
    email: validateEmail(email),
    password: validateNewPassword(password),
    confirmPassword: validatePasswordConfirm(password, confirmPassword),
  };
  const hasErrors = Object.values(errors).some(Boolean);

  // یه تابع کمکی: مقدار فیلد رو عوض کن و خطای کلی رو پاک کن
  const onChange = (setter: (value: string) => void) => (text: string) => {
    setter(text);
    setFormError(null);
  };

  const handleRegister = async () => {
    setSubmitted(true);
    setFormError(null);
    if (hasErrors) return;

    setLoading(true);
    const { error, needsEmailConfirmation } = await signUp(name, email, password);
    setLoading(false);

    if (error) {
      setFormError(error);
      return;
    }

    if (needsEmailConfirmation) {
      setConfirmationSentTo(email.trim());
    }
    // اگه تأیید ایمیل لازم نبود، session ساخته شده و RootNavigator خودش می‌ره سراغ تب‌ها
  };

  // حالت «ایمیل تأیید فرستاده شد»: به‌جای فرم، پیام موفقیت نشون بده
  if (confirmationSentTo) {
    return (
      <AuthLayout title="Check your email" subtitle="One last step before you can log in.">
        <FormMessage
          type="success"
          message={`Your account was created! We sent a confirmation link to ${confirmationSentTo}. Open it, then come back and log in.`}
        />
        <Button title="Back to login" onPress={() => navigation.goBack()} />
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Start keeping your pet's health and memories in one place."
      footer={
        <>
          <Text style={styles.footerText}>Already have an account?</Text>
          <Button title="Log in" variant="ghost" onPress={() => navigation.goBack()} />
        </>
      }
    >
      {formError && <FormMessage type="error" message={formError} />}

      <TextField
        label="Name"
        icon="person-outline"
        placeholder="Your name"
        value={name}
        onChangeText={onChange(setName)}
        error={submitted ? errors.name : undefined}
        autoCapitalize="words"
        autoComplete="name"
        textContentType="name"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => emailRef.current?.focus()}
      />

      <TextField
        ref={emailRef}
        label="Email"
        icon="mail-outline"
        placeholder="you@example.com"
        value={email}
        onChangeText={onChange(setEmail)}
        error={submitted ? errors.email : undefined}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        textContentType="emailAddress"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordRef.current?.focus()}
      />

      <TextField
        ref={passwordRef}
        label="Password"
        icon="lock-closed-outline"
        placeholder="Choose a password"
        value={password}
        onChangeText={onChange(setPassword)}
        error={submitted ? errors.password : undefined}
        hint={`At least ${PASSWORD_MIN_LENGTH} characters, with a letter and a number.`}
        secureTextEntry
        autoCapitalize="none"
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => confirmRef.current?.focus()}
      />

      <TextField
        ref={confirmRef}
        label="Confirm password"
        icon="shield-checkmark-outline"
        placeholder="Repeat your password"
        value={confirmPassword}
        onChangeText={onChange(setConfirmPassword)}
        error={submitted ? errors.confirmPassword : undefined}
        secureTextEntry
        autoCapitalize="none"
        autoComplete="new-password"
        textContentType="newPassword"
        returnKeyType="go"
        onSubmitEditing={handleRegister}
      />

      <Button title="Create account" onPress={handleRegister} loading={loading} />
    </AuthLayout>
  );
}

const styles = StyleSheet.create({
  footerText: {
    fontSize: 14,
    color: colors.textMuted,
  },
});
