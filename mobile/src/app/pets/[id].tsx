import { router, Stack, useLocalSearchParams } from "expo-router";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { usePets } from "../../context/PetContext";
import InfoRow from "../../components/pet/InfoRow";
import PawBackground from "../../components/PawBackground";
import { SPECIES_LOOK } from "../../components/pet/PetCard.styles";
import { calculateAge } from "../../utils/calculateAge";
import { Pet } from "../../types/models";
import { styles } from "../../styles/petDetails.styles";
import { colors } from "../../theme";

export default function PetDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { pets, removePet, loading } = usePets();

  const pet: Pet | undefined = pets.find((p) => p.id === id);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.primary} size="large" />
        <Text style={styles.stateText}>Loading pet...</Text>
      </View>
    );
  }
  if (!pet) {
    return (
      <View style={styles.center}>
        <View style={styles.stateIcon}>
          <Ionicons name="paw" size={44} color={colors.lilac} />
        </View>
        <Text style={styles.stateText}>Pet not found 🐾</Text>
      </View>
    );
  }

  const handleDelete = () => {
    Alert.alert("Delete pet", `Are you sure you want to delete ${pet.name}?`, [
      {
        text: "Cancel",
        style: "cancel",
      },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            await removePet(pet.id);
            router.back();
          } catch (error) {
            Alert.alert(
              "Error",
              error instanceof Error ? error.message : "Failed to delete pet.",
            );
          }
        },
      },
    ]);
  };

  return (
    <>
      <Stack.Screen options={{ title: pet.name }} />

      <View style={styles.screen}>
        <PawBackground />
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.hero}>
            <View
              style={[
                styles.avatar,
                { backgroundColor: SPECIES_LOOK[pet.species].bg },
              ]}
            >
              <Text style={styles.avatarEmoji}>
                {SPECIES_LOOK[pet.species].emoji}
              </Text>
            </View>
            <Text style={styles.name}>{pet.name} 🐾</Text>
            <View style={styles.chip}>
              <Text style={styles.chipText}>{pet.species}</Text>
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>About</Text>

            <InfoRow label="Species" value={pet.species} />

            <InfoRow label="Breed" value={pet.breed} />

            <InfoRow label="Gender" value={pet.gender} />

            <InfoRow label="Birth Date" value={pet.birth_date} />

            <InfoRow
              label="Age"
              value={pet.birth_date ? calculateAge(pet.birth_date) : null}
            />

            <InfoRow
              label="Weight"
              value={pet.weight_kg !== null ? `${pet.weight_kg} kg` : null}
            />

            <InfoRow label="Notes" value={pet.notes} />
          </View>

          <TouchableOpacity
            onPress={handleDelete}
            activeOpacity={0.8}
            style={styles.deleteButton}
          >
            <Ionicons name="trash-outline" size={19} color={colors.error} />
            <Text style={styles.deleteText}>Delete Pet</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </>
  );
}
