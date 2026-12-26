// استایل تب Pet Diary (بخش Styling — AI مجاز)
import { StyleSheet } from "react-native";
import { colors, radius, shadows, spacing } from "../theme";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    flexGrow: 1, // تا پیام «No memories yet» وسط صفحه بیاد
    padding: spacing.lg,
    paddingBottom: 120, // جا برای دکمه‌ی شناور Add Memory
    gap: spacing.md,
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
  },

  // --- هدر (مثل بقیه‌ی تب‌ها) ---
  header: {
    marginBottom: spacing.sm,
    gap: spacing.xs,
  },
  hello: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.primary,
  },
  title: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "600",
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
  },

  // --- حالت‌های loading و خطا ---
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    padding: spacing.lg,
  },
  stateText: {
    fontSize: 15,
    fontWeight: "500",
    color: colors.textSecondary,
  },
  errorText: {
    fontSize: 15,
    fontWeight: "500",
    color: colors.error,
    textAlign: "center",
  },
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
  // وقتی لیست هست ولی refresh خطا داده: پیام کوچیک زیر هدر
  inlineError: {
    marginTop: spacing.sm,
    paddingHorizontal: 12,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.errorSoft,
    fontSize: 13,
    lineHeight: 18,
    color: colors.error,
  },

  // --- جستجو (هم‌شکل input فرم‌ها) ---
  search: {
    flexDirection: "row",
    alignItems: "center",
    minHeight: 48,
    marginTop: spacing.md,
    paddingLeft: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.borderStrong,
    backgroundColor: colors.surface,
  },
  searchInput: {
    flex: 1,
    minWidth: 0, // روی وب، input رو مجبور می‌کنه توی کادر جا بشه
    paddingVertical: 10,
    paddingHorizontal: spacing.sm,
    fontSize: 16,
    color: colors.text,
  },
  searchClear: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },

  // --- ردیف چیپ‌ها ---
  // حاشیه‌ی منفی، ردیف رو تا لبه‌ی صفحه می‌بره تا چیپ‌ها موقع اسکرول وسط راه بریده نشن
  filterRow: {
    marginTop: spacing.sm,
    marginHorizontal: -spacing.lg,
  },
  filterRowContent: {
    gap: spacing.sm,
    paddingHorizontal: spacing.lg,
  },

  // --- تعداد نتیجه و Clear filters ---
  // ارتفاع ثابت، تا با اومدن و رفتن Clear filters لیست نپره
  results: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    minHeight: 44,
  },
  resultsText: {
    fontSize: 13,
    color: colors.textMuted,
    fontVariant: ["tabular-nums"],
  },
  clearButton: {
    justifyContent: "center",
    minHeight: 44, // اندازه‌ی مناسب برای لمس با انگشت
    paddingLeft: spacing.md,
  },
  clearText: {
    fontSize: 13,
    fontWeight: "600",
    color: colors.primary,
  },

  // --- وقتی هنوز خاطره‌ای نیست ---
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
    textAlign: "center",
  },
  emptyText: {
    fontSize: 14,
    lineHeight: 20,
    color: colors.textSecondary,
    textAlign: "center",
    maxWidth: 260,
  },

  // --- دکمه‌ی شناور Add Memory ---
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
