import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import OptionPicker from "../../components/ui/OptionPicker";
import PawBackground from "../../components/PawBackground";
import { SPECIES_LOOK } from "../../components/pet/PetCard.styles";
import { styles } from "../../styles/petForm.styles";
import { colors } from "../../theme";
import { Species, Gender, SPECIES, GENDERS, NewPet } from "../../types/models";
import { usePets } from "../../context/PetContext";
import { uploadPetImage } from "../../services/petImages.service";

// صدا زدن addPet از usePets()، و بعد از ذخیره‌ی موفق برگشتن با router.back().
export default function NewPetScreen() {
  const [name, setName] = useState<string>("");
  const [species, setSpecies] = useState<Species>("cat");
  const [breed, setBreed] = useState<string>("");
  const [gender, setGender] = useState<Gender | null>(null);
  const [birthDate, setBirthDate] = useState<string>("");
  const [weight, setWeight] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [image, setImage] = useState<{
    uri: string;
    mimeType: string;
  } | null>(null);

  const [loading, setLoading] = useState(false);

  const { addPet } = usePets();

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        "Permission required",
        "Please allow access to your photo library to select a pet picture.",
      );
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      const asset = result.assets[0];

      setImage({
        uri: asset.uri,
        mimeType: asset.mimeType ?? "image/jpeg",
      });
    }
  };

  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        "Permission required",
        "Please allow camera access to take a picture of your pet.",
      );
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled) {
      const asset = result.assets[0];

      setImage({
        uri: asset.uri,
        mimeType: asset.mimeType ?? "image/jpeg",
      });
    }
  };

  const handleAddPet = async () => {
    if (!name.trim()) {
      Alert.alert("Error", "Please enter your pet's name.");
      return;
    }

    const parsedWeight = weight.trim() ? Number(weight) : null;

    if (
      weight.trim() &&
      (parsedWeight === null ||
        !Number.isFinite(parsedWeight) ||
        parsedWeight <= 0)
    ) {
      Alert.alert("Error", "Please enter a valid weight.");
      return;
    }

    setLoading(true);

    try {
      let imagePath: string | null = null;

      // Upload image before adding pet
      if (image) {
        const { data, error } = await uploadPetImage(image.uri, image.mimeType);

        if (error) {
          Alert.alert("Upload failed", error);
          return;
        }

        imagePath = data;
      }

      const newPet: NewPet = {
        name: name.trim(),
        species,
        breed: breed.trim() || null,
        gender,
        birth_date: birthDate.trim() || null,
        weight_kg: parsedWeight,
        notes: notes.trim() || null,
        image_path: imagePath,
      };

      await addPet(newPet);

      Alert.alert("Success", "Your pet has been added successfully!", [
        { text: "OK", onPress: () => router.back() },
      ]);
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : "Something went wrong.",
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
            <TouchableOpacity
              onPress={() => {
                Alert.alert("Pet Picture", "Choose an option", [
                  {
                    text: "Take Photo",
                    onPress: takePhoto,
                  },
                  {
                    text: "Choose from Gallery",
                    onPress: pickImage,
                  },
                  {
                    text: "Cancel",
                    style: "cancel",
                  },
                ]);
              }}
              activeOpacity={0.8}
              style={[
                styles.avatar,
                { backgroundColor: SPECIES_LOOK[species].bg },
              ]}
            >
              {image ? (
                <Image source={{ uri: image.uri }} style={styles.avatarImage} />
              ) : (
                <Text style={styles.avatarEmoji}>
                  {SPECIES_LOOK[species].emoji}
                </Text>
              )}

              <View style={styles.avatarBadge}>
                <Ionicons name="camera" size={15} color={colors.onAccent} />
              </View>
            </TouchableOpacity>

            <Text style={styles.title}>Add a New Pet 🐾</Text>
            <Text style={styles.subtitle}>Tell us about your furry friend</Text>
            <Text style={styles.photoHint}>
              {image ? "Tap the picture to change it" : "Tap the picture to add a photo"}
            </Text>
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
