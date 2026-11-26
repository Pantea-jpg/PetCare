import { StyleSheet, Text, View } from "react-native";
import type { MainTabScreenProps } from "../../navigation/types";

export default function HomeScreen({ navigation }: MainTabScreenProps<"Home">) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>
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
