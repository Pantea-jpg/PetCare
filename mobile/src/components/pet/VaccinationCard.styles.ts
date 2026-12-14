// استایل کارت یادآوری واکسن (بخش Styling — AI مجاز)
import { StyleSheet } from "react-native";
import { colors, radius, shadows, spacing } from "../../theme";

export const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 12,
    paddingRight: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  icon: {
    width: 48,
    height: 48,
    borderRadius: radius.full,
    borderWidth: 3,
    borderColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  iconEmoji: {
    fontSize: 22,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
  },
  pet: {
    fontSize: 13,
    fontWeight: "500",
    color: colors.primary,
  },
  date: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.textMuted,
    fontVariant: ["tabular-nums"],
  },
  badge: {
    borderRadius: radius.sm,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    maxWidth: 96,
    alignItems: "center",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
    fontVariant: ["tabular-nums"],
  },
});

// فقط برای ظاهر: هر چی نوبت نزدیک‌تر، رنگ گرم‌تر
export const urgencyLook = (daysRemaining: number) => {
  if (daysRemaining <= 3) {
    return { bg: colors.errorSoft, text: colors.error }; // صورتی — خیلی نزدیک
  }
  if (daysRemaining <= 7) {
    return { bg: colors.warningSoft, text: colors.warning }; // هلویی — این هفته
  }
  return { bg: colors.primarySoft, text: colors.primary }; // یاسی — وقت هست
};
