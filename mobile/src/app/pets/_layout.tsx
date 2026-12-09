import { Stack } from "expo-router";
import { colors } from "../../theme";

// پوشه‌ی pets (بدون پرانتز) توی آدرس میاد:
//   pets/new.tsx   → /pets/new
//   pets/[id].tsx  → /pets/123   (هر چیزی جای [id] بیاد، با useLocalSearchParams خونده می‌شه)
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
    </Stack>
  );
}
