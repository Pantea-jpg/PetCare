import { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import { router, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { NewVaccination } from "../../../../types/models";
import { createVaccination } from "../../../../services/vaccinations.service";
import PawBackground from "../../../../components/PawBackground";
import { styles } from "../../../../styles/petForm.styles";
import { colors } from "../../../../theme";
import { getRemindersEnabled } from "../../../../services/storage.service";
import { rescheduleVaccinationReminders } from "../../../../services/notifications.service";

export default function NewVaccinationScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const [name, setName] = useState("");
  const [dateGiven, setDateGiven] = useState("");
  const [nextDueDate, setNextDueDate] = useState("");

  const [loading, setLoading] = useState(false);

  const handleAddVaccination = async () => {
    if (!name.trim() || !dateGiven.trim()) {
      Alert.alert("Error", "Please enter the vaccination name and date.");
      return;
    }

    try {
      setLoading(true);

      const vaccination: NewVaccination = {
        pet_id: id,
        name: name.trim(),
        date_given: dateGiven.trim(),
        next_due_date: nextDueDate.trim() || null,
      };

      const { error } = await createVaccination(vaccination);

      if (error) {
        throw new Error(error);
      }

      let reminderError = false;

      try {
        const remindersEnabled = await getRemindersEnabled();

        if (remindersEnabled) {
          await rescheduleVaccinationReminders();
        }
      } catch (error) {
        reminderError = true;
        console.error("Reminder update error:", error);
      }

      Alert.alert(
        reminderError ? "Vaccination saved" : "Success",
        reminderError
          ? "Vaccination was added, but reminders could not be updated."
          : "Vaccination added successfully!",
        [
          {
            text: "OK",
            onPress: () => router.back(),
          },
        ],
      );
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : "Failed to add vaccination.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.screen}>
      <PawBackground />

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.hero}>
            <View
              style={[styles.avatar, { backgroundColor: colors.lilacSoft }]}
            >
              <Text style={styles.avatarEmoji}>💉</Text>
            </View>

            <Text style={styles.title}>Add Vaccination 💉</Text>
            <Text style={styles.subtitle}>Keep their shots up to date</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.field}>
              <Text style={styles.label}>
                Vaccination Name <Text style={styles.required}>*</Text>
              </Text>

              <TextInput
                placeholder="e.g. Rabies"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
                style={styles.input}
                placeholderTextColor={colors.placeholder}
              />
            </View>

            <View style={styles.row}>
              <View style={[styles.field, styles.half]}>
                <Text style={styles.label}>
                  Date Given <Text style={styles.required}>*</Text>
                </Text>

                <TextInput
                  placeholder="YYYY-MM-DD"
                  value={dateGiven}
                  onChangeText={setDateGiven}
                  style={styles.input}
                  placeholderTextColor={colors.placeholder}
                />
              </View>

              <View style={[styles.field, styles.half]}>
                <Text style={styles.label}>Next Due Date</Text>

                <TextInput
                  placeholder="YYYY-MM-DD"
                  value={nextDueDate}
                  onChangeText={setNextDueDate}
                  style={styles.input}
                  placeholderTextColor={colors.placeholder}
                />
              </View>
            </View>
          </View>

          <TouchableOpacity
            onPress={handleAddVaccination}
            disabled={loading}
            activeOpacity={0.85}
            style={[styles.button, loading && styles.buttonDisabled]}
          >
            <Ionicons name="medkit-outline" size={18} color={colors.white} />

            <Text style={styles.buttonText}>
              {loading ? "Adding..." : "Add Vaccination"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.back()}
            disabled={loading}
            style={styles.cancel}
          >
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
