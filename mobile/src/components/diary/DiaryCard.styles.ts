// استایل کارت خاطره (بخش Styling — AI مجاز)
import { StyleSheet } from "react-native";
import { colors, radius, shadows, spacing } from "../../theme";

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  // عکس بالای کارت، لبه تا لبه. گوشه‌ها یه پیکسل کمتر از کارت (به‌خاطر حاشیه)
  image: {
    width: "100%",
    aspectRatio: 4 / 3,
    borderTopLeftRadius: radius.lg - 1,
    borderTopRightRadius: radius.lg - 1,
    backgroundColor: colors.primarySoft, // تا وقتی عکس لود بشه
  },
  body: {
    padding: spacing.md,
    gap: spacing.sm,
  },
  top: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  heading: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: "600",
    color: colors.text,
  },
  pet: {
    fontSize: 13,
    fontWeight: "500",
    color: colors.primary,
  },
  mood: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.xs,
    backgroundColor: colors.primarySoft,
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: spacing.xs,
  },
  moodEmoji: {
    fontSize: 14,
  },
  moodText: {
    fontSize: 12,
    fontWeight: "600",
    color: colors.primary,
  },
  description: {
    fontSize: 14,
    lineHeight: 21,
    color: colors.textSecondary,
  },
  date: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.textMuted,
    fontVariant: ["tabular-nums"],
  },
});
