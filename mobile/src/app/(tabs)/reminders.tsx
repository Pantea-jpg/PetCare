import { ActivityIndicator, FlatList, Text, View } from "react-native";
import VaccinationCard from "../../components/pet/VaccinationCard";
import { useState, useCallback } from "react";
import { usePets } from "../../context/PetContext";
import AsyncStorage from "@react-native-async-storage/async-storage";

import { Reminder, Vaccination } from "../../types/models";
import { getVaccinations } from "../../services/vaccinations.service";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import PawBackground from "../../components/PawBackground";
import { styles } from "../../styles/reminders.styles";
import { colors } from "../../theme";
import { useFocusEffect } from "expo-router";
import { REMINDERS_KEY } from "../../services/storage.service";

export default function RemindersScreen() {
  const { pets } = usePets();

  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [remindersEnabled, setRemindersEnabled] = useState(true);

  const calculateDaysRemaining = (date: string): number => {
    const [year, month, day] = date.split("-").map(Number);

    const dueDate = Date.UTC(year, month - 1, day);

    const today = new Date();

    const todayDate = Date.UTC(
      today.getFullYear(),
      today.getMonth(),
      today.getDate(),
    );

    return Math.round((dueDate - todayDate) / (1000 * 60 * 60 * 24));
  };

  const fetchReminders = async () => {
    try {
      setLoading(true);
      setError(null);

      const results = await Promise.all(
        pets.map(async (pet) => {
          const { data, error } = await getVaccinations(pet.id);

          if (error) {
            throw new Error(error);
          }

          return data.map((vaccination: Vaccination) => {
            if (!vaccination.next_due_date) {
              return null;
            }

            const daysRemaining = calculateDaysRemaining(
              vaccination.next_due_date,
            );

            if (daysRemaining < 0 || daysRemaining > 30) {
              return null;
            }

            return {
              id: vaccination.id,
              name: vaccination.name,
              petName: pet.name,
              nextDueDate: vaccination.next_due_date,
              daysRemaining,
            };
          });
        }),
      );

      const upcomingReminders = results.flat().filter((item) => item !== null);

      upcomingReminders.sort(
        (a: Reminder, b: Reminder) => a.daysRemaining - b.daysRemaining,
      );

      setReminders(upcomingReminders);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Failed to load reminders.",
      );
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const loadReminders = async () => {
        try {
          const savedValue = await AsyncStorage.getItem(REMINDERS_KEY);
          const enabled = savedValue === null ? true : JSON.parse(savedValue);

          if (!isActive) return;

          setRemindersEnabled(enabled);

          if (enabled) {
            await fetchReminders();
          } else {
            setReminders([]);
            setError(null);
            setLoading(false);
          }
        } catch (error) {
          if (isActive) {
            setError("Failed to load reminder settings.");
            setLoading(false);
          }
        }
      };

      loadReminders();

      return () => {
        isActive = false;
      };
    }, [pets]),
  );

  const header = (
    <View style={styles.header}>
      <Text style={styles.hello}>Don't forget 💜</Text>
      <Text style={styles.title}>Reminders 🔔</Text>
      <Text style={styles.subtitle}>Vaccinations due in the next 30 days</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <PawBackground />

      {loading && reminders.length === 0 ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : !remindersEnabled ? (
        <View style={styles.list}>
          {header}

          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name="notifications-off-outline"
                size={44}
                color={colors.primary}
              />
            </View>
            <Text style={styles.emptyTitle}>Reminders are off 🔕</Text>
            <Text style={styles.emptyText}>
              Turn on reminders in Settings to see upcoming vaccinations.
            </Text>
          </View>
        </View>
      ) : (
        <FlatList
          data={reminders}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <VaccinationCard
              name={item.name}
              petName={item.petName}
              nextDueDate={item.nextDueDate}
              daysRemaining={item.daysRemaining}
            />
          )}
          ListHeaderComponent={header}
          ListEmptyComponent={
            <View style={styles.empty}>
              <View style={styles.emptyIcon}>
                <Ionicons
                  name="notifications-outline"
                  size={44}
                  color={colors.primary}
                />
              </View>
              <Text style={styles.emptyTitle}>No upcoming vaccinations 🐾</Text>
              <Text style={styles.emptyText}>
                All caught up! Add a next due date to a vaccination to see it
                here.
              </Text>
            </View>
          }
          refreshing={loading}
          onRefresh={fetchReminders}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}
