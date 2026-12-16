import { Stack } from "expo-router";
import { colors } from "../../theme";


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
