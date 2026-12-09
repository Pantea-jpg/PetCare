// استایل‌ها (AI مجاز: Styling). کامپوننت رو خودت بنویس و این‌ها رو import کن:
// import { styles } from "./Button.styles";
import { StyleSheet } from "react-native";
import { colors, radius } from "../../theme";

export const styles = StyleSheet.create({
  base: {
    minHeight: 52,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  primary: {
    backgroundColor: colors.primary,
  },
  primaryPressed: {
    backgroundColor: colors.primaryDark,
  },
  ghost: {
    backgroundColor: "transparent",
  },
  ghostPressed: {
    backgroundColor: colors.primarySoft,
  },
  disabled: {
    opacity: 0.6,
  },
  text: {
    fontSize: 16,
    fontWeight: "700",
  },
  primaryText: {
    color: colors.white,
  },
  ghostText: {
    color: colors.primary,
  },
});
