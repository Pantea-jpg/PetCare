import type { ReactNode } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, spacing } from "../../theme";

type AuthLayoutProps = {
  title: string;
  subtitle: string;
  children: ReactNode; // خود فرم
  footer?: ReactNode; // لینک پایین کارت (مثلاً «حساب نداری؟ ثبت‌نام کن»)
};

// قالب مشترک صفحه‌های Login و Register، تا کد تکراری نداشته باشیم.
export default function AuthLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
  return (
    // SafeAreaView: محتوا زیر ناچ و نوار پایین گوشی نره
    <SafeAreaView style={styles.safeArea}>
      {/* KeyboardAvoidingView: وقتی کیبورد باز می‌شه، فرم رو بالا می‌بره که فیلدها زیرش نرن */}
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled" // با کیبورد باز هم بشه روی دکمه‌ها زد
          showsVerticalScrollIndicator={false}
        >
          {/* لوگو و اسم اپ */}
          <View style={styles.brand}>
            <View style={styles.logo}>
              <Ionicons name="paw" size={36} color={colors.white} />
            </View>
            <Text style={styles.appName}>PetCare</Text>
            <Text style={styles.tagline}>Manage their health. Remember every moment.</Text>
          </View>

          {/* کارت سفید فرم */}
          <View style={styles.card}>
            <View style={styles.header}>
              <Text style={styles.title} accessibilityRole="header">
                {title}
              </Text>
              <Text style={styles.subtitle}>{subtitle}</Text>
            </View>
            {children}
          </View>

          {footer && <View style={styles.footer}>{footer}</View>}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    padding: spacing.lg,
    gap: spacing.lg,
    width: "100%",
    maxWidth: 480, // روی تبلت خیلی پهن نشه
    alignSelf: "center",
  },
  brand: {
    alignItems: "center",
    gap: 6,
  },
  logo: {
    width: 72,
    height: 72,
    borderRadius: radius.full,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.sm,
    // سایه: iOS از shadow* استفاده می‌کنه، اندروید از elevation
    shadowColor: colors.primary,
    shadowOpacity: 0.35,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  appName: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.text,
  },
  tagline: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: "center",
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.md,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  header: {
    gap: 4,
    marginBottom: spacing.xs,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    flexWrap: "wrap",
  },
});
