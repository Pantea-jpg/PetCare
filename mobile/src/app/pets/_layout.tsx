import { Stack } from "expo-router";
import { colors } from "../../theme";

// پوشه‌ی pets (بدون پرانتز) توی آدرس میاد:
//   pets/new.tsx   → /pets/new
//   pets/[id].tsx  → /pets/123   (هر چیزی جای [id] بیاد، با useLocalSearchParams خونده می‌شه)
//   pets/[id]/vaccinations/new.tsx → /pets/123/vaccinations/new  (اونجا هم id همون 123 ِه)
// این Stack روی تب‌ها باز می‌شه، پس تب‌بار پایین صفحه دیده نمی‌شه و دکمه‌ی Back داره.
export default function PetsLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.primary,
        headerTitleStyle: { color: colors.text, fontWeight: "700" },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="new" options={{ title: "Add Pet" }} />
      <Stack.Screen name="[id]" options={{ title: "Pet Details" }} />
      <Stack.Screen name="[id]/edit" options={{ title: "Edit Pet" }} />
      <Stack.Screen
        name="[id]/vaccinations/new"
        options={{ title: "Add Vaccination" }}
      />
    </Stack>
  );
}
