// استایل صفحه‌ی جزئیات پت (بخش Styling — AI مجاز)
import { StyleSheet } from "react-native";
import { colors, radius, shadows, spacing } from "../theme";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
  },

  // --- بالای صفحه: آواتار استیکری حیوون ---
  hero: {
    alignItems: "center",
    gap: spacing.sm,
    paddingTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: radius.full,
    borderWidth: 6,
    borderColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.xs,
    ...shadows.float,
  },
  avatarEmoji: {
    fontSize: 56,
  },
  // عکس پت، کل دایره‌ی آواتار رو پر می‌کنه
  avatarImage: {
    width: "100%",
    height: "100%",
    borderRadius: radius.full,
  },
  name: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: "600",
    color: colors.text,
  },
  chip: {
    backgroundColor: colors.primarySoft,
    borderRadius: radius.full,
    paddingHorizontal: 12,
    paddingVertical: spacing.xs,
  },
  chipText: {
    color: colors.primary,
    fontSize: 13,
    fontWeight: "500",
    textTransform: "capitalize",
  },

  // --- کارت اطلاعات ---
  // گوشه‌ی کارت ۲۴ و فاصله‌ی داخلی ۱۲، پس سطرهای داخلش گوشه‌ی ۱۲ دارن
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 12,
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
    marginLeft: spacing.xs,
    marginTop: spacing.xs,
    marginBottom: spacing.xs,
  },

  // --- دکمه‌ی ویرایش: یاسی ملایم، تا با حذف (قرمز) اشتباه نشه ---
  editButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    minHeight: 52,
    marginTop: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: colors.lilac,
  },
  editText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: "500",
  },

  // --- دکمه‌ی حذف: قرمز ملایم، نه خیلی ترسناک ---
  deleteButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    minHeight: 52,
    borderRadius: radius.md,
    backgroundColor: colors.errorSoft,
    borderWidth: 1,
    borderColor: colors.errorBorder,
  },
  deleteText: {
    color: colors.error,
    fontSize: 16,
    fontWeight: "500",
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
    borderWidth: 4,
    borderColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  stateText: {
    fontSize: 17,
    fontWeight: "500",
    color: colors.text,
  },
});

// --- بخش واکسن‌ها توی صفحه‌ی جزئیات ---
export const vaccStyles = StyleSheet.create({
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.tint,
    borderRadius: radius.sm,
    padding: 12,
  },
  icon: {
    width: 40,
    height: 40,
    borderRadius: radius.full,
    backgroundColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
  },
  iconEmoji: {
    fontSize: 20,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 15,
    fontWeight: "500",
    color: colors.text,
  },
  meta: {
    fontSize: 12,
    lineHeight: 16,
    color: colors.textMuted,
    fontVariant: ["tabular-nums"],
  },
  dueChip: {
    alignSelf: "flex-start",
    marginTop: spacing.xs,
    backgroundColor: colors.primarySoft,
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  dueChipText: {
    fontSize: 12,
    fontWeight: "500",
    color: colors.primary,
    fontVariant: ["tabular-nums"],
  },
  // دکمه‌ی حذف واکسن: فقط آیکون، ولی ۴۴×۴۴ تا با انگشت راحت زده بشه.
  // حاشیه‌ی منفی، فضای خالی دور آیکون رو از ارتفاع و لبه‌ی راست سطر کم می‌کنه
  deleteButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
    marginRight: -spacing.sm,
    marginVertical: -spacing.xs,
  },
  message: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: "center",
    paddingVertical: spacing.sm,
  },
  error: {
    color: colors.error,
  },
  // دکمه‌ی «Add Vaccination» با خط‌چین یاسی، مثل جای خالی یه استیکر
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    minHeight: 48,
    borderRadius: radius.sm,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: colors.lilacDeep,
    backgroundColor: colors.field,
  },
  addButtonText: {
    color: colors.primary,
    fontSize: 15,
    fontWeight: "500",
  },
});
