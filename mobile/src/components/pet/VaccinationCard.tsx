import { View, Text } from "react-native";
import { styles, urgencyLook } from "./VaccinationCard.styles";

interface VaccinationCardProps {
  name: string;
  petName: string;
  nextDueDate: string;
  daysRemaining: number;
}

export default function VaccinationCard({
  name,
  petName,
  nextDueDate,
  daysRemaining,
}: VaccinationCardProps) {
  const look = urgencyLook(daysRemaining);

  return (
    <View style={styles.card}>
      <View style={[styles.icon, { backgroundColor: look.bg }]}>
        <Text style={styles.iconEmoji}>💉</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {name}
        </Text>

        <Text style={styles.pet}>🐾 {petName}</Text>

        <Text style={styles.date}>Next due: {nextDueDate}</Text>
      </View>

      <View style={[styles.badge, { backgroundColor: look.bg }]}>
        <Text style={[styles.badgeText, { color: look.text }]}>
          {daysRemaining === 0
            ? "Due today!"
            : `${daysRemaining} day${daysRemaining === 1 ? "" : "s"} remaining`}
        </Text>
      </View>
    </View>
  );
}
