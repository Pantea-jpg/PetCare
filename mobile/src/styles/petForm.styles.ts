// استایل فرم پت (Add Pet، و بعداً Edit) — بخش Styling، AI مجاز
import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "../theme";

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
    paddingBottom: spacing.xl * 2,
    gap: 18,
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
  },

  // --- بالای صفحه: آواتار که با انتخاب نوع حیوون عوض می‌شه ---
  hero: {
    alignItems: "center",
    gap: 4,
  },
  avatar: {
    width: 92,
    height: 92,
    borderRadius: radius.full,
    borderWidth: 5,
    borderColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.sm,
    shadowColor: colors.primary,
    shadowOpacity: 0.2,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  avatarEmoji: {
    fontSize: 44,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
  },

  // --- کارت فرم ---
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: 18,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.primary,
    shadowOpacity: 0.1,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
  field: {
    gap: 8,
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
    fontWeight: "700",
    color: colors.text,
  },
  required: {
    color: colors.error,
  },
  input: {
    backgroundColor: "#FBF9FF",
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    paddingVertical: 13,
    fontSize: 16,
    color: colors.text,
  },
  textArea: {
    minHeight: 110,
  },

  // --- دکمه‌ها ---
  button: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    minHeight: 54,
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: colors.primary,
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: colors.white,
    fontSize: 17,
    fontWeight: "700",
  },
  cancel: {
    alignItems: "center",
    paddingVertical: 10,
  },
  cancelText: {
    color: colors.textMuted,
    fontSize: 15,
    fontWeight: "600",
  },
});
