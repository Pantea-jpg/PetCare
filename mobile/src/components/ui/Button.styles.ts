// استایل‌ها (AI مجاز: Styling). کامپوننت رو خودت بنویس و این‌ها رو import کن:
// import { styles } from "./Button.styles";
import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "../../theme";

export const styles = StyleSheet.create({
  base: {
    minHeight: 52,
    borderRadius: radius.md,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    flexDirection: "row",
    gap: spacing.sm,
  },
  // دکمه‌ی اصلی: یاسی #BF8BFF با متن تیره (متن سفید روش خوانا نیست)
  primary: {
    backgroundColor: colors.accent,
  },
  primaryPressed: {
    backgroundColor: colors.accentPressed,
    transform: [{ scale: 0.98 }],
  },
  ghost: {
    backgroundColor: "transparent",
  },
  ghostPressed: {
    backgroundColor: colors.tint,
  },
  disabled: {
    opacity: 0.6,
  },
  text: {
    fontSize: 16,
    fontWeight: "600",
  },
  primaryText: {
    color: colors.onAccent,
  },
  ghostText: {
    color: colors.primary,
  },
});
