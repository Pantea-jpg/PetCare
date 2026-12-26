// استایل خلاصه‌ی داشبورد بالای تب My Pets (بخش Styling — AI مجاز)
import { StyleSheet } from "react-native";
import { colors, radius, shadows, spacing } from "../../theme";

export const styles = StyleSheet.create({
  container: {
    gap: 12,
    marginBottom: spacing.lg,
  },
  greeting: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "600",
    color: colors.text,
    marginBottom: spacing.xs,
  },
  // هم‌شکل نوار خطای My Pets
  error: {
    padding: 12,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    overflow: "hidden", // توی iOS گوشه‌ی گرد Text بدون این دیده نمی‌شه
    backgroundColor: colors.errorSoft,
    fontSize: 13,
    lineHeight: 18,
    color: colors.error,
  },
  stats: {
    flexDirection: "row",
    gap: 12,
  },

  // --- کارت نزدیک‌ترین واکسن ---
  nextCard: {
    gap: spacing.sm,
    padding: spacing.md,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    ...shadows.card,
  },
  nextTitle: {
    fontSize: 13,
    fontWeight: "500",
    color: colors.textMuted,
  },
  // ارتفاع ثابت، تا موقع عوض شدن Loading با واکسن، صفحه نپره
  nextRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    minHeight: 40,
  },
  nextInfo: {
    flex: 1,
    gap: 2,
  },
  nextName: {
    fontSize: 16,
    lineHeight: 21,
    fontWeight: "600",
    color: colors.text,
  },
  nextPet: {
    fontSize: 13,
    fontWeight: "500",
    color: colors.primary,
  },
  // رنگش از urgencyLook می‌آد، مثل تب Reminders
  badge: {
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: spacing.xs,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "600",
    fontVariant: ["tabular-nums"],
  },
  message: {
    flex: 1,
    fontSize: 14,
    color: colors.textSecondary,
  },
});
