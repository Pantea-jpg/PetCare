// استایل کارت‌های عددی داشبورد (بخش Styling — AI مجاز)
import { StyleSheet } from "react-native";
import { colors, radius, shadows, spacing } from "../../theme";

export const styles = StyleSheet.create({
  // سه تا کارت کنار هم، هر کدوم یک‌سوم عرض
  card: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    ...shadows.card,
  },
  icon: {
    width: 36,
    height: 36,
    borderRadius: radius.full,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xs,
    backgroundColor: colors.primarySoft,
  },
  value: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: "600",
    color: colors.text,
    fontVariant: ["tabular-nums"],
  },
  label: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: "500",
    color: colors.textMuted,
  },
});
