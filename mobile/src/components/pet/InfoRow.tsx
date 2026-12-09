import { View, Text } from "react-native";
import { styles } from "./InfoRow.styles";

interface InfoRowProps {
  label: string;
  value: string | number | null;
}

export default function InfoRow({ label, value }: InfoRowProps) {
  const isEmpty = value === null || value === "";

  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, isEmpty && styles.empty]}>
        {isEmpty ? "—" : value}
      </Text>
    </View>
  );
}
