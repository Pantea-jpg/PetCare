import { StyleSheet, Text, View } from "react-native";

// TODO (خودت): لیست پت‌ها با FlatList (داده از getPets در pets.service)
export default function MyPetsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Pets</Text>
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
