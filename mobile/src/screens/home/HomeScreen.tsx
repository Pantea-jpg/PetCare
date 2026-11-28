import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import type { MainTabScreenProps } from "../../navigation/types";
import { signOut } from "../../services/auth.service";

export default function HomeScreen({ navigation }: MainTabScreenProps<"Home">) {
  const handleLogOut = async () => {
    const result = await signOut();

    if (result.error) {
      Alert.alert("Sign out Error", result.error);
      return;
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>
      <Pressable onPress={handleLogOut}>
        <Text>Log Out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
  },
});
