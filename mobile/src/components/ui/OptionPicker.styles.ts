// استایل OptionPicker — گزینه‌ها به شکل «چیپ»های گرد پاستلی (بخش Styling — AI مجاز)
import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "../../theme";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
  },
  option: {
    minHeight: 36,
    justifyContent: "center",
    paddingHorizontal: spacing.md,
    borderRadius: radius.full,
    backgroundColor: colors.field,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
  },
  // گزینه‌ی انتخاب‌شده: یاسی پررنگ، بدون درخشش
  selectedOption: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  optionText: {
    color: colors.textSecondary,
    fontSize: 14,
    fontWeight: "500",
    textTransform: "capitalize", // "cat" → "Cat"
  },
  selectedOptionText: {
    color: colors.onAccent,
    fontWeight: "600",
  },
});
