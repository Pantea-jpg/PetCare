import { StyleSheet, Text, View } from "react-native";

// TODO (خودت): لیست واکسن‌ها/یادآورهای پیش‌رو با FlatList
export default function RemindersScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reminders</Text>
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
