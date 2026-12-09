// استایل InfoRow — هر سطر یه «قرص» یاسی کم‌رنگ: برچسب سمت چپ، مقدار سمت راست (بخش Styling — AI مجاز)
import { StyleSheet } from "react-native";
import { colors, radius } from "../../theme";

export const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 16,
    backgroundColor: colors.background,
    borderRadius: radius.md,
    paddingHorizontal: 16,
    paddingVertical: 13,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.textMuted,
  },
  value: {
    flexShrink: 1,
    textAlign: "right",
    fontSize: 15,
    fontWeight: "700",
    color: colors.text,
  },
  empty: {
    color: colors.placeholder,
    fontWeight: "600",
  },
});
