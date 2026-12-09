// استایل OptionPicker — گزینه‌ها به شکل «چیپ»های گرد پاستلی (بخش Styling — AI مجاز)
import { StyleSheet } from "react-native";
import { colors, radius } from "../../theme";

export const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  option: {
    paddingVertical: 9,
    paddingHorizontal: 16,
    borderRadius: radius.full,
    backgroundColor: "#FBF9FF",
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  selectedOption: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    shadowColor: colors.primary,
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  optionText: {
    color: colors.textMuted,
    fontSize: 14,
    fontWeight: "600",
    textTransform: "capitalize", // "cat" → "Cat"
  },
  selectedOptionText: {
    color: colors.white,
    fontWeight: "700",
  },
});
