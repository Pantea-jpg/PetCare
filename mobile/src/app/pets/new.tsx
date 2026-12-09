import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import OptionPicker from "../../components/ui/OptionPicker";
import PawBackground from "../../components/PawBackground";
import { SPECIES_LOOK } from "../../components/pet/PetCard.styles";
import { styles } from "../../styles/petForm.styles";
import { colors } from "../../theme";
import { Species, Gender, SPECIES, GENDERS, NewPet } from "../../types/models";
import { usePets } from "../../context/PetContext";

// صدا زدن addPet از usePets()، و بعد از ذخیره‌ی موفق برگشتن با router.back().
export default function NewPetScreen() {
  const [name, setName] = useState<string>("");
  const [species, setSpecies] = useState<Species>("cat");
  const [breed, setBreed] = useState<string>("");
  const [gender, setGender] = useState<Gender | null>(null);
  const [birthDate, setBirthDate] = useState<string>("");
  const [weight, setWeight] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const [loading, setLoading] = useState(false);

  const { addPet } = usePets();

  const handleAddPet = async () => {
    if (!name.trim()) {
      Alert.alert("Error", "Please enter your pet name.");
      return;
    }

    const parsedWeight = weight.trim() ? Number(weight) : null;

    if (
      parsedWeight !== null &&
      (!Number.isFinite(parsedWeight) || parsedWeight <= 0)
    ) {
      Alert.alert("Error", "Please enter a valid weight.");
      return;
    }

    try {
      setLoading(true);

      const newPet: NewPet = {
        name: name.trim(),
        species,
        breed: breed.trim() || null,
        gender,
        birth_date: birthDate.trim() || null,
        weight_kg: parsedWeight,
        notes: notes.trim() || null,
      };

      await addPet(newPet);

      Alert.alert("Success", "Your pet has been added successfully!", [
        {
          text: "OK",
          onPress: () => router.back(),
        },
      ]);
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : "Failed to add pet.",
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
          {/* آواتار بالای فرم با انتخاب نوع حیوون عوض می‌شه */}
          <View style={styles.hero}>
            <View
              style={[
                styles.avatar,
                { backgroundColor: SPECIES_LOOK[species].bg },
              ]}
            >
              <Text style={styles.avatarEmoji}>
                {SPECIES_LOOK[species].emoji}
              </Text>
            </View>
            <Text style={styles.title}>Add a New Pet 🐾</Text>
            <Text style={styles.subtitle}>Tell us about your furry friend</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.field}>
              <Text style={styles.label}>
                Pet Name <Text style={styles.required}>*</Text>
              </Text>
              <TextInput
                placeholder="Enter pet name"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
                style={styles.input}
                placeholderTextColor={colors.placeholder}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>
                Species <Text style={styles.required}>*</Text>
              </Text>
              <OptionPicker
                options={SPECIES}
                selected={species}
                onSelect={(value) => setSpecies(value as Species)}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Breed</Text>
              <TextInput
                placeholder="Enter breed"
                value={breed}
                onChangeText={setBreed}
                style={styles.input}
                placeholderTextColor={colors.placeholder}
              />
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Gender</Text>
              <OptionPicker
                options={GENDERS}
                selected={gender}
                onSelect={(value) => setGender(value as Gender)}
              />
            </View>

            <View style={styles.row}>
              <View style={[styles.field, styles.half]}>
                <Text style={styles.label}>Birth Date</Text>
                <TextInput
                  placeholder="YYYY-MM-DD"
                  value={birthDate}
                  onChangeText={setBirthDate}
                  style={styles.input}
                  placeholderTextColor={colors.placeholder}
                />
              </View>

              <View style={[styles.field, styles.half]}>
                <Text style={styles.label}>Weight (kg)</Text>
                <TextInput
                  placeholder="e.g. 4.5"
                  value={weight}
                  onChangeText={setWeight}
                  keyboardType="decimal-pad"
                  style={styles.input}
                  placeholderTextColor={colors.placeholder}
                />
              </View>
            </View>

            <View style={styles.field}>
              <Text style={styles.label}>Notes</Text>
              <TextInput
                placeholder="Additional information about your pet..."
                value={notes}
                onChangeText={setNotes}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
                style={[styles.input, styles.textArea]}
                placeholderTextColor={colors.placeholder}
              />
            </View>
          </View>

          <TouchableOpacity
            onPress={handleAddPet}
            disabled={loading}
            activeOpacity={0.85}
            style={[styles.button, loading && styles.buttonDisabled]}
          >
            <Ionicons name="paw" size={18} color={colors.white} />
            <Text style={styles.buttonText}>
              {loading ? "Adding..." : "Add Pet"}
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
