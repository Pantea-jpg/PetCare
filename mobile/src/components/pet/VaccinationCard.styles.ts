// استایل کارت یادآوری واکسن (بخش Styling — AI مجاز)
import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "../../theme";

export const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.primary,
    shadowOpacity: 0.1,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  icon: {
    width: 52,
    height: 52,
    borderRadius: radius.full,
    borderWidth: 3,
    borderColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  iconEmoji: {
    fontSize: 24,
  },
  info: {
    flex: 1,
    gap: 3,
  },
  name: {
    fontSize: 17,
    fontWeight: "800",
    color: colors.text,
  },
  pet: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.primary,
  },
  date: {
    fontSize: 12,
    color: colors.textMuted,
  },
  badge: {
    borderRadius: radius.md,
    paddingHorizontal: 10,
    paddingVertical: 8,
    maxWidth: 96,
    alignItems: "center",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "800",
    textAlign: "center",
  },
});

// فقط برای ظاهر: هر چی نوبت نزدیک‌تر، رنگ گرم‌تر
export const urgencyLook = (daysRemaining: number) => {
  if (daysRemaining <= 3) {
    return { bg: "#FDE7F1", text: colors.error }; // صورتی — خیلی نزدیک
  }
  if (daysRemaining <= 7) {
    return { bg: "#FFE9D6", text: "#B5652A" }; // هلویی — این هفته
  }
  return { bg: colors.primarySoft, text: colors.primary }; // یاسی — وقت هست
};
