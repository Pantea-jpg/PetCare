// استایل InfoRow — هر سطر یه «قرص» یاسی کم‌رنگ: برچسب سمت چپ، مقدار سمت راست (بخش Styling — AI مجاز)
// گوشه‌ی ۱۲ چون داخل کارتی با گوشه‌ی ۲۴ و فاصله‌ی داخلی ۱۲ می‌شینه
import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "../../theme";

export const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: spacing.md,
    backgroundColor: colors.tint,
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: "400",
    color: colors.textSecondary,
  },
  value: {
    flexShrink: 1,
    textAlign: "right",
    fontSize: 15,
    fontWeight: "500",
    color: colors.text,
    fontVariant: ["tabular-nums"],
  },
  empty: {
    color: colors.placeholder,
    fontWeight: "400",
  },
});
