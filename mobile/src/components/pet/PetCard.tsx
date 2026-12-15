import { TouchableOpacity, Text, View, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Pet } from "../../types/models";
import { colors } from "../../theme";
import { SPECIES_LOOK, styles } from "./PetCard.styles";
import { getPetImageUrl } from "../../services/petImages.service";

interface PetCardProps {
  pet: Pet;
  onPress: (id: string) => void;
}

const PetCard = ({ pet, onPress }: PetCardProps) => {
  const look = SPECIES_LOOK[pet.species];
  const imageUrl = pet.image_path ? getPetImageUrl(pet.image_path) : null;

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={() => onPress(pet.id)}
    >
      <View style={[styles.avatar, { backgroundColor: look.bg }]}>
        {imageUrl ? (
          <Image
            source={{ uri: imageUrl }}
            style={styles.avatarImage}
            resizeMode="cover"
          />
        ) : (
          <Text style={styles.emoji}>{look.emoji}</Text>
        )}
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {pet.name}
        </Text>

        <View style={styles.row}>
          <View style={styles.chip}>
            <Text style={styles.chipText}>{pet.species}</Text>
          </View>

          <Text style={styles.breed} numberOfLines={1}>
            {pet.breed || "Unknown breed"}
          </Text>
        </View>
      </View>

      <View style={styles.chevron}>
        <Ionicons name="chevron-forward" size={18} color={colors.primary} />
      </View>
    </TouchableOpacity>
  );
};

export default PetCard;
