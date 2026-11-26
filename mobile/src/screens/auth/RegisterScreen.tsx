import { Pressable, StyleSheet, Text, View } from "react-native";
import type { AuthScreenProps } from "../../navigation/types";

export default function RegisterScreen({
  navigation,
}: AuthScreenProps<"Register">) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register</Text>
      <Pressable
        style={styles.button}
        onPress={() => {
          navigation.goBack();
        }}
      >
        <Text style={styles.buttonText}>Already have an account? Login</Text>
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
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    backgroundColor: "#6C63FF",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
});
