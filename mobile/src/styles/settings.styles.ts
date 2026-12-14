// استایل تب Settings (بخش Styling — AI مجاز)
import { StyleSheet } from "react-native";
import { colors, radius, shadows, spacing } from "../theme";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    padding: spacing.lg,
    gap: spacing.md,
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
  },

  // --- حالت loading: spinner وسط صفحه ---
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
  },

  // --- عنوان‌ها (مثل My Pets و Reminders) ---
  header: {
    marginBottom: spacing.sm,
    gap: spacing.xs,
  },
  hello: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.primary,
  },
  title: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "600",
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.6,
    marginLeft: spacing.xs,
    marginBottom: -spacing.sm,
  },

  // --- هر تنظیم یه کارت سفیده: متن چپ، Switch راست ---
  settingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.md,
    paddingVertical: 14,
    ...shadows.card,
  },
  // دایره‌ی یاسی پشت آیکون (اختیاری؛ اگه آیکون گذاشتی)
  rowIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.sm,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
  },
  // روی View دور دو تا Text بذار تا Switch به لبه‌ی راست بچسبه
  rowText: {
    flex: 1,
    gap: 2,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
  },
  description: {
    fontSize: 13,
    lineHeight: 18,
    color: colors.textMuted,
  },

  // --- دکمه‌ی خروج: قرمز ملایم، نه پررنگ ---
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    minHeight: 52,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.errorBorder,
    backgroundColor: colors.errorSoft,
    marginTop: spacing.sm,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.error,
  },
});

// Switch با style رنگ نمی‌گیره، با prop می‌گیره:
// <Switch trackColor={switchColors.track} thumbColor={switchColors.thumb} ... />
export const switchColors = {
  track: { false: colors.borderStrong, true: colors.accent },
  thumb: colors.white,
};
