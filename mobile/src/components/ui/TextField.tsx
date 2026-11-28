import { useState, type ComponentProps, type Ref } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputInstance,
  type TextInputProps,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, spacing } from "../../theme";

type IconName = ComponentProps<typeof Ionicons>["name"];

// همه‌ی props معمولی TextInput رو قبول می‌کنه، به‌علاوه‌ی چند تا prop خودمون
type TextFieldProps = TextInputProps & {
  label: string;
  icon?: IconName;
  error?: string; // اگه پر باشه، کادر قرمز می‌شه و متن خطا زیرش میاد
  hint?: string; // راهنمای خاکستری زیر فیلد (وقتی خطا نداریم)
  ref?: Ref<TextInputInstance>; // برای اینکه بشه از بیرون focus رو بهش داد
};

export default function TextField({
  label,
  icon,
  error,
  hint,
  secureTextEntry,
  ref,
  style,
  onFocus,
  onBlur,
  ...inputProps // بقیه‌ی props مستقیم می‌رن به TextInput
}: TextFieldProps) {
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(true); // برای دکمه‌ی چشم (نمایش/مخفی کردن رمز)

  const borderColor = error ? colors.error : focused ? colors.primary : colors.border;
  const iconColor = error ? colors.error : focused ? colors.primary : colors.placeholder;

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>

      <View style={[styles.inputRow, { borderColor }, focused && styles.inputRowFocused]}>
        {icon && <Ionicons name={icon} size={20} color={iconColor} />}

        <TextInput
          ref={ref}
          style={[styles.input, style]}
          placeholderTextColor={colors.placeholder}
          secureTextEntry={secureTextEntry && hidden}
          accessibilityLabel={label}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          {...inputProps}
        />

        {/* فقط برای فیلدهای رمز، دکمه‌ی چشم نشون می‌دیم */}
        {secureTextEntry && (
          <Pressable
            onPress={() => setHidden((h) => !h)}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={hidden ? "Show password" : "Hide password"}
          >
            <Ionicons
              name={hidden ? "eye-outline" : "eye-off-outline"}
              size={20}
              color={colors.textMuted}
            />
          </Pressable>
        )}
      </View>

      {error ? (
        <View style={styles.messageRow}>
          <Ionicons name="alert-circle" size={14} color={colors.error} />
          <Text style={styles.errorText} accessibilityLiveRegion="polite">
            {error}
          </Text>
        </View>
      ) : hint ? (
        <Text style={styles.hintText}>{hint}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.text,
  },
  inputRow: {
    flexDirection: "row", // آیکون، فیلد و دکمه‌ی چشم کنار هم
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
    flex: 1, // همه‌ی جای باقی‌مونده رو بگیر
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
