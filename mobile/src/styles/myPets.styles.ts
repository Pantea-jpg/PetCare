// استایل صفحه‌ی My Pets (بخش Styling — AI مجاز)
import { StyleSheet } from "react-native";
import { colors, radius, spacing } from "../theme";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  list: {
    flexGrow: 1, // تا پیام «No pets yet» وسط صفحه بیاد
    padding: spacing.lg,
    paddingBottom: 120, // جا برای دکمه‌ی شناور Add Pet
    gap: 14,
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
  },

  // --- هدر ---
  header: {
    marginBottom: spacing.sm,
    gap: 4,
  },
  hello: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.primary,
  },
  title: {
    fontSize: 30,
    fontWeight: "800",
    color: colors.text,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textMuted,
  },

  // --- وقتی هنوز پتی نیست ---
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    paddingVertical: spacing.xl,
  },
  emptyIcon: {
    width: 104,
    height: 104,
    borderRadius: radius.full,
    backgroundColor: colors.primarySoft,
    borderWidth: 5,
    borderColor: colors.white,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing.sm,
    shadowColor: colors.primary,
    shadowOpacity: 0.2,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.text,
  },
  emptyText: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: "center",
    maxWidth: 260,
  },

  // --- دکمه‌ی شناور Add Pet ---
  fab: {
    position: "absolute",
    right: spacing.lg,
    bottom: spacing.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.primary,
    borderRadius: radius.full,
    paddingHorizontal: 22,
    paddingVertical: 15,
    shadowColor: colors.primary,
    shadowOpacity: 0.35,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  fabText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "700",
  },
});
