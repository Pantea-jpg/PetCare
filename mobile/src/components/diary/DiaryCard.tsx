import { Image, Text, View } from "react-native";

import { DiaryEntry, MOODS } from "../../types/models";

import { getPetImageUrl } from "../../services/petImages.service";

import { styles } from "./DiaryCard.styles";
import { formatDiaryDate } from "../../utils/date";

interface DiaryCardProps {
  entry: DiaryEntry;
  petName: string;
}

export default function DiaryCard({ entry, petName }: DiaryCardProps) {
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

        <Text style={styles.date}>📅 {formattedDate}</Text>
      </View>
    </View>
  );
}
