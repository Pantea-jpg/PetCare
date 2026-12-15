// استایل فرم پت (Add Pet، و بعداً Edit) — بخش Styling، AI مجاز
import { StyleSheet } from "react-native";
import { colors, radius, shadows, spacing } from "../theme";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
  },

  // --- بالای صفحه: آواتار که با انتخاب نوع حیوون عوض می‌شه ---
  hero: {
    alignItems: "center",
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  avatar: {
    width: 92,
    height: 92,
    borderRadius: radius.full,
    borderWidth: 4,
    borderColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.sm,
    ...shadows.float,
  },
  avatarEmoji: {
    fontSize: 44,
  },
  // عکس انتخاب‌شده، کل دایره‌ی آواتار رو پر می‌کنه (حاشیه‌ی سفید از خود avatar می‌آد)
  avatarImage: {
    width: "100%",
    height: "100%",
    borderRadius: radius.full,
  },
  // دکمه‌ی کوچیک دوربین گوشه‌ی آواتار: نشون می‌ده آواتار قابل‌لمسه
  avatarBadge: {
    position: "absolute",
    right: -4,
    bottom: -4,
    width: 32,
    height: 32,
    borderRadius: radius.full,
    backgroundColor: colors.accent,
    borderWidth: 3,
    borderColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  photoHint: {
    fontSize: 13,
    fontWeight: "500",
    color: colors.primary,
    marginTop: spacing.xs,
  },
  title: {
    fontSize: 24,
    lineHeight: 30,
    fontWeight: "600",
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
  },

  // --- کارت فرم ---
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: 20,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  field: {
    gap: spacing.sm,
  },
  row: {
    flexDirection: "row",
    gap: 12,
  },
  half: {
    flex: 1,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.text,
  },
  required: {
    color: colors.error,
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
  textArea: {
    minHeight: 112,
    textAlignVertical: "top",
  },

  // --- دکمه‌ها ---
  button: {
    backgroundColor: colors.accent,
    borderRadius: radius.md,
    minHeight: 52,
    flexDirection: "row",
    gap: spacing.sm,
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
  cancel: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 44,
  },
  cancelText: {
    color: colors.textSecondary,
    fontSize: 15,
    fontWeight: "500",
  },
});
