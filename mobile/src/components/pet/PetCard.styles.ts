// استایل کارت پت (بخش Styling — AI مجاز)
import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "../../theme";

export const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.primary,
    shadowOpacity: 0.1,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: radius.full,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: colors.white,
  },
  emoji: {
    fontSize: 28,
  },
  info: {
    flex: 1,
    gap: 6,
  },
  name: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.text,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  chip: {
    backgroundColor: colors.primarySoft,
    borderRadius: radius.full,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  chipText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: "700",
    textTransform: "capitalize", // "cat" → "Cat" فقط با استایل
  },
  breed: {
    flexShrink: 1,
    color: colors.textMuted,
    fontSize: 13,
  },
  chevron: {
    width: 32,
    height: 32,
    borderRadius: radius.full,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
});

// فقط برای ظاهر: ایموجی و رنگ پاستلی آواتار برای هر نوع حیوون
export const SPECIES_LOOK = {
  dog: { emoji: "🐶", bg: "#FFE9D6" },
  cat: { emoji: "🐱", bg: "#EFE8FF" },
  rabbit: { emoji: "🐰", bg: "#FDE7F1" },
  bird: { emoji: "🐦", bg: "#E1F2FF" },
  hamster: { emoji: "🐹", bg: "#FFF3D1" },
  other: { emoji: "🐾", bg: "#E4F5EC" },
} as const;
