import { StyleSheet, Text, View } from "react-native";

// TODO (خودت): تنظیمات با AsyncStorage + دکمه‌ی Log out (signOut از auth.service)
export default function SettingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
  },
});
