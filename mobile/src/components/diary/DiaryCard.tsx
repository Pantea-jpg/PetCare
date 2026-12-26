import { Image, Text, View, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { DiaryEntry, MOODS } from "../../types/models";
import { getPetImageUrl } from "../../services/petImages.service";
import { formatDiaryDate } from "../../utils/date";
import { colors } from "../../theme";

import { styles } from "./DiaryCard.styles";

interface DiaryCardProps {
  entry: DiaryEntry;
  petName: string;
  onDelete: (entry: DiaryEntry) => void;
}

export default function DiaryCard({
  entry,
  petName,
  onDelete,
}: DiaryCardProps) {
  const mood = MOODS.find((item) => item.value === entry.mood);
  const imageUrl = getPetImageUrl(entry.image_path);
  const formattedDate = formatDiaryDate(entry.entry_date);

  return (
    <View style={styles.card}>
      {imageUrl && (
        <Image
          source={{ uri: imageUrl }}
          style={styles.image}
          resizeMode="cover"
        />
      )}

      <View style={styles.body}>
        <View style={styles.top}>
          <View style={styles.heading}>
            <Text style={styles.title}>{entry.title}</Text>
            <Text style={styles.pet}>🐾 {petName}</Text>
          </View>

          {mood && (
            <View style={styles.mood}>
              <Text style={styles.moodEmoji}>{mood.emoji}</Text>
              <Text style={styles.moodText}>{mood.label}</Text>
            </View>
          )}
        </View>

        {!!entry.description && (
          <Text style={styles.description}>{entry.description}</Text>
        )}

        <View style={styles.footer}>
          <Text style={styles.date}>📅 {formattedDate}</Text>

          <TouchableOpacity
            onPress={() => onDelete(entry)}
            activeOpacity={0.7}
            style={styles.deleteButton}
          >
            <Ionicons name="trash-outline" size={16} color={colors.error} />
            <Text style={styles.deleteText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
