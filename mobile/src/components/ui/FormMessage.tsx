import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, spacing } from "../../theme";

type FormMessageProps = {
  type: "error" | "success";
  message: string;
};

// یه کادر رنگی بالای فرم برای پیام‌های کلی (مثلاً «رمز اشتباهه» یا «حسابت ساخته شد»).
// بهتر از Alert هست چون کاربر رو قطع نمی‌کنه و پیام جلوی چشمش می‌مونه.
export default function FormMessage({ type, message }: FormMessageProps) {
  const isError = type === "error";
  const color = isError ? colors.error : colors.success;

  return (
    <View
      style={[styles.box, isError ? styles.errorBox : styles.successBox]}
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
    >
      <Ionicons name={isError ? "alert-circle" : "checkmark-circle"} size={20} color={color} />
      <Text style={[styles.text, { color }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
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
    fontWeight: "500",
  },
});
