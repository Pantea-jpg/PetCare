import { SplashScreen, Stack } from "expo-router";
import { AuthProvider, useAuth } from "../context/AuthContext";
import { PetsProvider } from "../context/PetContext";
import { colors } from "../theme";
import * as Notifications from "expo-notifications";

// اسپلش‌اسکرین (لوگوی اول اپ) رو نگه دار تا وقتی بفهمیم کاربر لاگین هست یا نه.
// بدون این، یه لحظه صفحه‌ی login دیده می‌شه و بعد می‌پره.
SplashScreen.preventAutoHideAsync();

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

// فایل _layout.tsx ریشه، اولین چیزیه که Expo Router اجرا می‌کنه و دور همه‌ی صفحه‌ها می‌پیچه.
// پس AuthProvider رو اینجا می‌ذاریم تا همه‌ی صفحه‌ها به useAuth() دسترسی داشته باشن.
export default function RootLayout() {
  return (
    <AuthProvider>
      <PetsProvider>
        <SplashScreenController />
        <RootNavigator />
      </PetsProvider>
    </AuthProvider>
  );
}

function SplashScreenController() {
  const { loading } = useAuth();
  if (!loading) {
    SplashScreen.hideAsync();
  }
  return null;
}

function RootNavigator() {
  const { session } = useAuth();

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!session}>
        <Stack.Screen name="(tabs)" />
        {/* صفحه‌های pets هم فقط برای کاربر لاگین‌شده‌ان؛ هدرشون رو pets/_layout.tsx می‌سازه */}
        <Stack.Screen name="pets" />
        {/* این صفحه layout جدا نداره، پس هدرش اینجا تنظیم می‌شه (هم‌شکل هدر pets) */}
        <Stack.Screen
          name="diary/new"
          options={{
            headerShown: true,
            title: "Add Memory",
            headerBackButtonDisplayMode: "minimal",
            headerStyle: { backgroundColor: colors.background },
            headerTintColor: colors.primary,
            headerTitleStyle: { color: colors.text, fontWeight: "700" },
            headerShadowVisible: false,
          }}
        />
      </Stack.Protected>

      <Stack.Protected guard={!session}>
        <Stack.Screen name="(auth)" />
      </Stack.Protected>
    </Stack>
  );
}
