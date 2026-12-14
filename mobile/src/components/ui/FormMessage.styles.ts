// استایل‌ها (AI مجاز: Styling). کامپوننت رو خودت بنویس و این‌ها رو import کن:
// import { styles } from "./FormMessage.styles";
import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "../../theme";

export const styles = StyleSheet.create({
  box: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: spacing.sm,
    padding: 12,
    borderRadius: radius.sm,
  },
  errorBox: {
    backgroundColor: colors.errorSoft,
  },
  successBox: {
    backgroundColor: colors.successSoft,
  },
  text: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "400",
  },
});
