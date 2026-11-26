import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import RootNavigator from "./src/navigation/RootNavigator";


export default function App() {
  return (
    //کمک می‌کنه محتوا زیر ناچ و نوار پایین گوشی نره
    <SafeAreaProvider>
      {/*باید کل اپ رو بپوشونه، و فقط یک بار */}
      <NavigationContainer>
        <RootNavigator />
      </NavigationContainer>
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}
