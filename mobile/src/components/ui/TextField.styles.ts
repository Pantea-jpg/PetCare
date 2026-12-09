// استایل‌ها (AI مجاز: Styling). کامپوننت رو خودت بنویس و این‌ها رو import کن:
// import { styles } from "./TextField.styles";
import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "../../theme";

export const styles = StyleSheet.create({
  wrapper: {
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    borderWidth: 1.5,
    borderRadius: radius.md,
    paddingHorizontal: 14,
    backgroundColor: colors.surface,
  },
  inputRowFocused: {
    backgroundColor: colors.primarySoft,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 16,
    color: colors.text,
  },
  messageRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  errorText: {
    flex: 1,
    fontSize: 13,
    color: colors.error,
  },
  hintText: {
    fontSize: 13,
    color: colors.textMuted,
  },
});
