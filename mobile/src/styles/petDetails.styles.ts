// استایل صفحه‌ی جزئیات پت (بخش Styling — AI مجاز)
import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "../theme";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xl * 2,
    gap: 18,
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
  },

  // --- بالای صفحه ---
  hero: {
    alignItems: "center",
    gap: 8,
    paddingTop: spacing.sm,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: radius.full,
    borderWidth: 6,
    borderColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
    shadowColor: colors.primary,
    shadowOpacity: 0.22,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 5,
  },
  avatarEmoji: {
    fontSize: 58,
  },
  name: {
    fontSize: 30,
    fontWeight: "800",
    color: colors.text,
  },
  chip: {
    backgroundColor: colors.primarySoft,
    borderRadius: radius.full,
    paddingHorizontal: 14,
    paddingVertical: 5,
  },
  chipText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: "700",
    textTransform: "capitalize",
  },

  // --- کارت اطلاعات ---
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: 8,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.primary,
    shadowOpacity: 0.1,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: colors.text,
    marginLeft: 4,
    marginBottom: 4,
  },

  // --- دکمه‌ی حذف: قرمز ملایم، نه خیلی ترسناک ---
  deleteButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    minHeight: 52,
    borderRadius: radius.md,
    backgroundColor: colors.errorSoft,
    borderWidth: 1.5,
    borderColor: "#F6C5D3",
  },
  deleteText: {
    color: colors.error,
    fontSize: 16,
    fontWeight: "700",
  },

  // --- حالت‌های «در حال بارگذاری» و «پیدا نشد» ---
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 12,
    padding: spacing.lg,
    backgroundColor: colors.background,
  },
  stateIcon: {
    width: 96,
    height: 96,
    borderRadius: radius.full,
    backgroundColor: colors.primarySoft,
    borderWidth: 5,
    borderColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  stateText: {
    fontSize: 18,
    fontWeight: "700",
    color: colors.text,
  },
});
