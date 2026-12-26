// استایل صفحه‌ی My Pets (بخش Styling — AI مجاز)
import { StyleSheet } from "react-native";
import { colors, radius, shadows, spacing } from "../theme";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    flexGrow: 1, // تا پیام «No pets yet» وسط صفحه بیاد
    padding: spacing.lg,
    paddingBottom: 120, // جا برای دکمه‌ی شناور Add Pet
    gap: 12,
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
  },

  // --- هدر ---
  header: {
    marginBottom: spacing.md,
    gap: spacing.xs,
  },
  title: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "600",
    color: colors.text,
  },
  // وقتی داشبورد بالاشه، My Pets دیگه عنوان صفحه نیست، عنوان یه بخشه
  sectionTitle: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: "600",
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
  },

  // --- بار اول که هنوز لیست نیومده: spinner وسط صفحه ---
  // (پس‌زمینه نداره تا یاسیِ screen و پنجه‌های PawBackground دیده بشن)
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: spacing.lg,
  },

  // --- وقتی هنوز پتی نیست ---
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    paddingVertical: spacing.xl,
  },
  emptyIcon: {
    width: 104,
    height: 104,
    borderRadius: radius.full,
    backgroundColor: colors.primarySoft,
    borderWidth: 4,
    borderColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.sm,
    ...shadows.card,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: colors.text,
  },
  emptyText: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
    textAlign: "center",
    maxWidth: 260,
  },

  // --- وقتی لیست نیومده: دکمه‌ی Try Again (هم‌شکل تب Diary) ---
  retryButton: {
    alignItems: "center",
    justifyContent: "center",
    minHeight: 48,
    marginTop: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.lilac,
    backgroundColor: colors.primarySoft,
  },
  retryText: {
    fontSize: 15,
    fontWeight: "600",
    color: colors.primary,
  },

  // --- وقتی لیست هست ولی refresh خطا داده: نوار خطا زیر هدر ---
  // فاصله‌ی کناری نداره، چون list خودش padding داره (هم‌تراز با کارت‌ها)
  errorBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: spacing.xs,
    paddingLeft: spacing.md,
    paddingRight: spacing.xs,
    borderRadius: radius.md,
    backgroundColor: colors.errorSoft,
  },
  errorBannerText: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 13,
    lineHeight: 18,
    color: colors.error,
  },
  errorBannerButton: {
    justifyContent: "center",
    minHeight: 44, // اندازه‌ی مناسب برای لمس با انگشت
    paddingHorizontal: 12,
  },
  errorBannerButtonText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.error,
  },

  // --- دکمه‌ی شناور Add Pet ---
  fab: {
    position: "absolute",
    right: spacing.lg,
    bottom: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    backgroundColor: colors.accent,
    borderRadius: radius.full,
    paddingHorizontal: spacing.lg,
    minHeight: 52,
    ...shadows.float,
  },
  fabText: {
    color: colors.onAccent,
    fontSize: 16,
    fontWeight: "600",
  },
});
