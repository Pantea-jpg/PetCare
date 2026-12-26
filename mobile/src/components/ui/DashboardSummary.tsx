import { Text, TouchableOpacity, View } from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import StatCard from "./StatCard";

import { Pet, Vaccination, DiaryEntry } from "../../types/models";
import { calculateDaysRemaining } from "../../utils/date";
import { colors } from "../../theme";
import { urgencyLook } from "../pet/VaccinationCard.styles";
import { styles } from "./DashboardSummary.styles";

interface DashboardSummaryProps {
  name: string;
  pets: Pet[];
  vaccinations: Vaccination[];
  diaryEntries: DiaryEntry[];
  loading: boolean;
  error: string | null;
}

export default function DashboardSummary({
  name,
  pets,
  vaccinations,
  diaryEntries,
  loading,
  error,
}: DashboardSummaryProps) {
  const upcomingVaccinations = vaccinations
    .filter((vaccination) => {
      if (!vaccination.next_due_date) return false;

      const days = calculateDaysRemaining(vaccination.next_due_date);

      return days >= 0 && days <= 30;
    })
    .sort(
      (a, b) =>
        calculateDaysRemaining(a.next_due_date!) -
        calculateDaysRemaining(b.next_due_date!),
    );

  const nextVaccination = upcomingVaccinations[0];

  const nextPet = nextVaccination
    ? pets.find((pet) => pet.id === nextVaccination.pet_id)
    : undefined;

  const nextDays = nextVaccination
    ? calculateDaysRemaining(nextVaccination.next_due_date!)
    : 0;

  const daysText =
    nextDays === 0
      ? "Today"
      : nextDays === 1
        ? "1 day left"
        : `${nextDays} days left`;

  const handleDuePress = () => {
    router.push("/reminders");
  };

  const handleMemoriesPress = () => {
    router.push("/diary");
  };

  const handleNextVaccinationPress = () => {
    if (nextPet) {
      router.push(`/pets/${nextPet.id}`);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.greeting} numberOfLines={1}>
        Hello, {name} 👋
      </Text>

      {error ? (
        <Text style={styles.error}>Couldn't load dashboard information.</Text>
      ) : (
        <>
          <View style={styles.stats}>
            <StatCard icon="paw" value={pets.length} label="Pets" />

            <StatCard
              icon="calendar-outline"
              value={
                loading && vaccinations.length === 0
                  ? "–"
                  : upcomingVaccinations.length
              }
              label="Due"
              onPress={handleDuePress}
            />

            <StatCard
              icon="book-outline"
              value={
                loading && diaryEntries.length === 0 ? "–" : diaryEntries.length
              }
              label="Memories"
              onPress={handleMemoriesPress}
            />
          </View>

          <TouchableOpacity
            activeOpacity={0.75}
            disabled={!nextVaccination || !nextPet}
            onPress={handleNextVaccinationPress}
            style={styles.nextCard}
          >
            <Text style={styles.nextTitle}>Next vaccination</Text>

            <View style={styles.nextRow}>
              {loading && vaccinations.length === 0 ? (
                <Text style={styles.message}>Loading...</Text>
              ) : nextVaccination && nextPet ? (
                <>
                  <View style={styles.nextInfo}>
                    <Text style={styles.nextName} numberOfLines={1}>
                      {nextVaccination.name}
                    </Text>

                    <Text style={styles.nextPet} numberOfLines={1}>
                      🐾 {nextPet.name}
                    </Text>
                  </View>

                  <View
                    style={[
                      styles.badge,
                      { backgroundColor: urgencyLook(nextDays).bg },
                    ]}
                  >
                    <Text
                      style={[
                        styles.badgeText,
                        { color: urgencyLook(nextDays).text },
                      ]}
                    >
                      {daysText}
                    </Text>
                  </View>

                  <Ionicons
                    name="chevron-forward"
                    size={18}
                    color={colors.primary}
                  />
                </>
              ) : (
                <Text style={styles.message}>No upcoming vaccinations 🎉</Text>
              )}
            </View>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}
