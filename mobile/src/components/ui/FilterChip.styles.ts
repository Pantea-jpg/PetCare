// استایل چیپ‌های فیلتر (بخش Styling — AI مجاز)
// هم‌رنگ OptionPicker، تا «انتخاب‌شده» همه‌جای اپ یه شکل باشه
import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "../../theme";

export const styles = StyleSheet.create({
  chip: {
    minHeight: 40,
    justifyContent: "center",
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
    backgroundColor: colors.surface,
  },
  selectedChip: {
    borderColor: colors.accent,
    backgroundColor: colors.accent,
  },
  text: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.textSecondary,
  },
  selectedText: {
    fontWeight: "600",
    color: colors.onAccent,
  },
});
