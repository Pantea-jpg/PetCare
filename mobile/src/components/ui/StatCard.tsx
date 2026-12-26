import { Text, TouchableOpacity, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { colors } from "../../theme";
import { styles } from "./StatCard.styles";

interface StatCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  value: number | string;
  label: string;
  onPress?: () => void;
}

export default function StatCard({
  icon,
  value,
  label,
  onPress,
}: StatCardProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={onPress}
      disabled={!onPress}
      style={styles.card}
    >
      <View style={styles.icon}>
        <Ionicons name={icon} size={18} color={colors.primary} />
      </View>

      <Text style={styles.value}>{value}</Text>

      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
}
