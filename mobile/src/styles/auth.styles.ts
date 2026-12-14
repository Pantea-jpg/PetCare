// استایل مشترک صفحه‌های login و register (بخش Styling — AI مجاز)
// پوشه‌ی src/app فقط برای صفحه‌هاست؛ برای همین استایل‌ها اینجا، بیرون از app هستن.
import { StyleSheet } from "react-native";
import { colors, radius, shadows, spacing } from "../theme";

export const authStyles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    padding: spacing.lg,
    gap: spacing.lg,
    width: "100%",
    maxWidth: 440,
    alignSelf: "center",
  },

  // --- لوگو و اسم اپ ---
  header: {
    alignItems: "center",
    gap: spacing.xs,
  },
  // لوگو مثل یه استیکر: دایره‌ی یاسی با حاشیه‌ی سفید
  logo: {
    width: 88,
    height: 88,
    borderRadius: radius.full,
    backgroundColor: colors.primarySoft,
    borderWidth: 4,
    borderColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.sm,
    ...shadows.card,
  },
  heart: {
    position: "absolute",
    top: 0,
    right: 0,
    width: 24,
    height: 24,
    borderRadius: radius.full,
    backgroundColor: colors.accent,
    borderWidth: 3,
    borderColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  appName: {
    fontSize: 28,
    fontWeight: "600",
    color: colors.text,
  },
  tagline: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
    textAlign: "center",
  },

  // --- کارت فرم ---
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    color: colors.text,
    textAlign: "center",
    marginBottom: spacing.xs,
  },
  input: {
    backgroundColor: colors.field,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
    minHeight: 48,
    fontSize: 16,
    color: colors.text,
  },
  // دکمه‌ی یاسی با متن تیره، بدون درخشش
  button: {
    backgroundColor: colors.accent,
    borderRadius: radius.md,
    minHeight: 52,
    alignItems: "center",
    justifyContent: "center",
    marginTop: spacing.sm,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: colors.onAccent,
    fontSize: 16,
    fontWeight: "600",
  },
  link: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
    marginTop: spacing.xs,
  },
});
