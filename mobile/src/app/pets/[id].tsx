import {
  router,
  Stack,
  useFocusEffect,
  useLocalSearchParams,
} from "expo-router";
import { deleteVaccination } from "../../services/vaccinations.service";
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { usePets } from "../../context/PetContext";
import InfoRow from "../../components/pet/InfoRow";
import PawBackground from "../../components/PawBackground";
import { SPECIES_LOOK } from "../../components/pet/PetCard.styles";
import { calculateAge } from "../../utils/calculateAge";
import { Pet, Vaccination } from "../../types/models";
import { styles, vaccStyles } from "../../styles/petDetails.styles";
import { colors } from "../../theme";
import { useCallback, useState } from "react";
import { getVaccinations } from "../../services/vaccinations.service";
import { getPetImageUrl } from "../../services/petImages.service";
import { rescheduleVaccinationReminders } from "../../services/notifications.service";
import { getRemindersEnabled } from "../../services/storage.service";

export default function PetDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [vaccinations, setVaccinations] = useState<Vaccination[]>([]);
  const [vaccinationLoading, setVaccinationLoading] = useState(false);
  const [vaccinationError, setVaccinationError] = useState<string | null>(null);

  const { pets, removePet, loading } = usePets();

  const pet: Pet | undefined = pets.find((p) => p.id === id);

  const handleDeleteVaccination = (vaccinationId: string) => {
    Alert.alert(
      "Delete Vaccination",
      "Are you sure you want to delete this vaccination?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              const { error } = await deleteVaccination(vaccinationId);

              if (error) {
                throw new Error(error);
              }

              setVaccinations((currentVaccinations) =>
                currentVaccinations.filter(
                  (vaccination) => vaccination.id !== vaccinationId,
                ),
              );

              try {
                const remindersEnabled = await getRemindersEnabled();

                if (remindersEnabled) {
                  await rescheduleVaccinationReminders();
                }
              } catch (reminderError) {
                console.error(
                  "Error rescheduling vaccination reminders:",
                  reminderError,
                );
              }

              Alert.alert("Success", "Vaccination deleted successfully.");
            } catch (error) {
              console.error("Delete vaccination error:", error);

              Alert.alert(
                "Error",
                error instanceof Error
                  ? error.message
                  : "Couldn't delete this vaccination. Please try again.",
              );
            }
          },
        },
      ],
    );
  };

  useFocusEffect(
    useCallback(() => {
      let isMounted = true;

      const fetchVaccinations = async () => {
        if (!pet?.id) return;

        try {
          setVaccinationLoading(true);
          setVaccinationError(null);

          const { data, error } = await getVaccinations(pet.id);

          if (error) {
            throw new Error(error);
          }

          if (isMounted) {
            setVaccinations(data);
          }
        } catch (error) {
          if (isMounted) {
            setVaccinationError(
              error instanceof Error
                ? error.message
                : "Failed to load vaccinations.",
            );
          }
        } finally {
          if (isMounted) {
            setVaccinationLoading(false);
          }
        }
      };

      fetchVaccinations();

      return () => {
        isMounted = false;
      };
    }, [pet?.id]),
  );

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

  const look = SPECIES_LOOK[pet.species];
  const imageUrl = pet.image_path ? getPetImageUrl(pet.image_path) : null;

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

            try {
              const remindersEnabled = await getRemindersEnabled();

              if (remindersEnabled) {
                await rescheduleVaccinationReminders();
              }
            } catch (error) {
              console.error("Failed to update reminders:", error);
            }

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
            <View style={[styles.avatar, { backgroundColor: look.bg }]}>
              {imageUrl ? (
                <Image
                  source={{ uri: imageUrl }}
                  style={styles.avatarImage}
                  resizeMode="cover"
                />
              ) : (
                <Text style={styles.avatarEmoji}>{look.emoji}</Text>
              )}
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

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Vaccinations 💉</Text>

            {vaccinationLoading ? (
              <Text style={vaccStyles.message}>Loading vaccinations...</Text>
            ) : vaccinationError ? (
              <Text style={[vaccStyles.message, vaccStyles.error]}>
                {vaccinationError}
              </Text>
            ) : vaccinations.length === 0 ? (
              <Text style={vaccStyles.message}>No vaccinations yet.</Text>
            ) : (
              vaccinations.map((vaccination) => (
                <View key={vaccination.id} style={vaccStyles.item}>
                  <View style={vaccStyles.icon}>
                    <Text style={vaccStyles.iconEmoji}>💉</Text>
                  </View>

                  <View style={vaccStyles.info}>
                    <Text style={vaccStyles.name}>{vaccination.name}</Text>

                    <Text style={vaccStyles.meta}>
                      Date given: {vaccination.date_given}
                    </Text>

                    <View style={vaccStyles.dueChip}>
                      <Text style={vaccStyles.dueChipText}>
                        Next due: {vaccination.next_due_date || "—"}
                      </Text>
                    </View>
                  </View>

                  <TouchableOpacity
                    onPress={() => handleDeleteVaccination(vaccination.id)}
                    activeOpacity={0.7}
                    style={vaccStyles.deleteButton}
                  >
                    <Ionicons
                      name="trash-outline"
                      size={20}
                      color={colors.error}
                    />
                  </TouchableOpacity>
                </View>
              ))
            )}

            <TouchableOpacity
              onPress={() => router.push(`/pets/${pet.id}/vaccinations/new`)}
              activeOpacity={0.8}
              style={vaccStyles.addButton}
            >
              <Ionicons name="add" size={20} color={colors.primary} />
              <Text style={vaccStyles.addButtonText}>Add Vaccination</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            onPress={() => router.push(`/pets/${pet.id}/edit`)}
            activeOpacity={0.8}
            style={styles.editButton}
          >
            <Ionicons name="create-outline" size={19} color={colors.primary} />
            <Text style={styles.editText}>Edit Pet</Text>
          </TouchableOpacity>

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
