// استایل فیلد تاریخ (بخش Styling — AI مجاز)
// کادر بیرونی هم‌شکل input توی petForm.styles، تا کنار بقیه‌ی فیلدها یکدست باشه
import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "../../theme";

export const styles = StyleSheet.create({
  field: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 48,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
    borderRadius: radius.md,
    backgroundColor: colors.field,
  },
  // کل کادر (به‌جز ضربدر) قابل‌لمسه
  dateButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    minHeight: 45, // ۴۸ منهای دو تا حاشیه‌ی ۱.۵
    paddingHorizontal: spacing.md,
  },
  dateText: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
    fontVariant: ["tabular-nums"],
  },
  placeholder: {
    color: colors.placeholder,
  },
  // ضربدر داخل کادر، سمت راست
  clearButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
});
