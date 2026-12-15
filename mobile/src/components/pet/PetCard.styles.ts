// استایل کارت پت (بخش Styling — AI مجاز)
import { StyleSheet } from "react-native";
import { colors, radius, shadows, spacing } from "../../theme";

export const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: 12,
    paddingRight: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadows.card,
  },
  // آواتار استیکری: دایره‌ی رنگی با حاشیه‌ی سفید
  avatar: {
    width: 56,
    height: 56,
    borderRadius: radius.full,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: colors.white,
  },
  emoji: {
    fontSize: 28,
  },
  // عکس پت، کل دایره‌ی آواتار رو پر می‌کنه
  avatarImage: {
    width: "100%",
    height: "100%",
    borderRadius: radius.full,
  },
  info: {
    flex: 1,
    gap: spacing.xs,
  },
  name: {
    fontSize: 17,
    fontWeight: "600",
    color: colors.text,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  chip: {
    backgroundColor: colors.primarySoft,
    borderRadius: radius.full,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
  },
  chipText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: "500",
    textTransform: "capitalize", // "cat" → "Cat" فقط با استایل
  },
  breed: {
    flexShrink: 1,
    color: colors.textSecondary,
    fontSize: 13,
  },
  chevron: {
    width: 32,
    height: 32,
    borderRadius: radius.full,
    backgroundColor: colors.tint,
    alignItems: "center",
    justifyContent: "center",
  },
});

// فقط برای ظاهر: ایموجی و رنگ پاستلی آواتار برای هر نوع حیوون.
// آواتارها تنها جای رنگی اپ هستن؛ رنگ‌ها کم‌رنگ موندن تا کنار یاسی بنشینن.
export const SPECIES_LOOK = {
  dog: { emoji: "🐶", bg: "#FFEBDC" },
  cat: { emoji: "🐱", bg: "#EEE2FF" },
  rabbit: { emoji: "🐰", bg: "#FDE8F2" },
  bird: { emoji: "🐦", bg: "#E2F0FF" },
  hamster: { emoji: "🐹", bg: "#FFF3D6" },
  other: { emoji: "🐾", bg: "#E5D0FF" },
} as const;
