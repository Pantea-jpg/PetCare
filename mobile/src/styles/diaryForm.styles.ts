// استایل بخش عکس توی فرم خاطره (بخش Styling — AI مجاز)
// بقیه‌ی فرم از petForm.styles استفاده می‌کنه تا هم‌شکل Add Pet بمونه.
import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "../theme";

export const styles = StyleSheet.create({
  // کادر خالی: خط‌چین، یعنی «اینجا عکس بذار»
  photoBox: {
    minHeight: 132,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: colors.lilac,
    backgroundColor: colors.field,
    overflow: "hidden",
  },
  // وقتی عکس انتخاب شده: خط‌چین می‌ره و نسبت مثل DiaryCard می‌شه (همون چیزی که بعداً توی لیست می‌بینه)
  photoBoxFilled: {
    minHeight: 0,
    aspectRatio: 4 / 3,
    borderWidth: 0,
  },
  photo: {
    width: "100%",
    height: "100%",
  },
  photoHint: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.primary,
  },
  // دکمه‌های زیر عکس: Take Photo سمت چپ، Remove Photo سمت راست
  photoActions: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  photoAction: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    minHeight: 44, // اندازه‌ی مناسب برای لمس با انگشت
  },
  photoActionText: {
    fontSize: 14,
    fontWeight: "500",
    color: colors.primary,
  },
  removeText: {
    color: colors.error,
  },
});
