import { useState } from "react";

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";

import { router, useLocalSearchParams } from "expo-router";
import { NewVaccination } from "../../../types/models";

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

      const vaccination = {
        pet_id: id,
        name: name.trim(),
        date_given: dateGiven.trim(),
        next_due_date: nextDueDate.trim() || null,
      };

      const { error } = await createVaccination(vaccination);

      if (error) {
        throw new Error(error);
      }

      Alert.alert("Success", "Vaccination added successfully!", [
        {
          text: "OK",
          onPress: () => router.back(),
        },
      ]);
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
    <ScrollView keyboardShouldPersistTaps="handled">
      <Text>Add Vaccination 💉</Text>

      <Text>Vaccination Name *</Text>

      <TextInput
        placeholder="Enter vaccination name"
        value={name}
        onChangeText={setName}
      />

      <Text>Date Given *</Text>

      <TextInput
        placeholder="YYYY-MM-DD"
        value={dateGiven}
        onChangeText={setDateGiven}
      />

      <Text>Next Due Date</Text>

      <TextInput
        placeholder="YYYY-MM-DD"
        value={nextDueDate}
        onChangeText={setNextDueDate}
      />

      <TouchableOpacity onPress={handleAddVaccination} disabled={loading}>
        <Text>{loading ? "Adding..." : "Add Vaccination"}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.back()} disabled={loading}>
        <Text>Cancel</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
function createVaccination(vaccination: { pet_id: string; name: string; date_given: string; next_due_date: string | null; }): { error: any; } | PromiseLike<{ error: any; }> {
    throw new Error("Function not implemented.");
}

