import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

import { usePets } from "../../context/PetContext";
import { createDiaryEntry } from "../../services/diary.service";

import {
  uploadPetImage,
  deletePetImage,
} from "../../services/petImages.service";

import { MOODS, Mood } from "../../types/models";

import { styles } from "../../styles/petForm.styles";
import { styles as photoStyles } from "../../styles/diaryForm.styles";
import { styles as chipStyles } from "../../components/ui/OptionPicker.styles";

import { colors } from "../../theme";

import OptionPicker from "../../components/ui/OptionPicker";
import PawBackground from "../../components/PawBackground";
import { getLocalDate } from "../../utils/date";
import { useImagePicker } from "../../hooks/useImagePicker";

export default function NewDiaryEntryScreen() {
  const router = useRouter();
  const { pets } = usePets();

  const { image, setImage, pickImage, takePhoto } = useImagePicker([4, 3]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [entryDate, setEntryDate] = useState(getLocalDate);
  const [selectedPet, setSelectedPet] = useState<string | null>(
    pets[0]?.id ?? null,
  );
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);
  const [loading, setLoading] = useState(false);

  // Select the first pet when pets finish loading
  useEffect(() => {
    if (!selectedPet && pets.length > 0) {
      setSelectedPet(pets[0].id);
    }
  }, [pets, selectedPet]);

  // Save the diary entry
  const handleSave = async () => {
    if (loading) return;

    if (!selectedPet) {
      Alert.alert("Missing Pet", "Please select a pet.");
      return;
    }

    if (!title.trim()) {
      Alert.alert("Missing Title", "Please enter a title.");
      return;
    }

    if (!entryDate.trim()) {
      Alert.alert("Missing Date", "Please enter a date.");
      return;
    }

    setLoading(true);

    let uploadedImagePath: string | null = null;
    let entrySaved = false;

    try {
      // Upload the selected photo first
      if (image) {
        const uploadResult = await uploadPetImage(image.uri, image.mimeType);

        if (uploadResult.error || !uploadResult.data) {
          throw new Error(uploadResult.error ?? "Failed to upload the photo.");
        }

        uploadedImagePath = uploadResult.data;
      }

      // Create the diary entry
      const { error } = await createDiaryEntry({
        pet_id: selectedPet,
        title: title.trim(),
        description: description.trim() || null,
        entry_date: entryDate.trim(),
        mood: selectedMood,
        image_path: uploadedImagePath,
      });

      if (error) {
        throw new Error(error);
      }

      entrySaved = true;

      Alert.alert("Success", "Your memory was saved successfully!", [
        {
          text: "OK",
          onPress: () => router.back(),
        },
      ]);
    } catch (error) {
      // Remove the uploaded photo if saving the entry failed
      if (uploadedImagePath && !entrySaved) {
        try {
          const cleanup = await deletePetImage(uploadedImagePath);

          if (cleanup.error) {
            console.error(
              "Failed to clean up uploaded diary image:",
              cleanup.error,
            );
          }
        } catch (cleanupError) {
          console.error("Image cleanup error:", cleanupError);
        }
      }

      console.error("Create diary entry error:", error);

      Alert.alert(
        "Error",
        error instanceof Error ? error.message : "Failed to save your memory.",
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
          {/* Header */}
          <View style={styles.hero}>
            <View
              style={[styles.avatar, { backgroundColor: colors.lilacSoft }]}
            >
              <Text style={styles.avatarEmoji}>📖</Text>
            </View>

            <Text style={styles.title}>Add a Memory 💜</Text>

            <Text style={styles.subtitle}>Save a special moment</Text>
          </View>

          {/* Form */}
          <View style={styles.card}>
            {/* Pet Selection */}
            <View style={styles.field}>
              <Text style={styles.label}>
                Pet <Text style={styles.required}>*</Text>
              </Text>

              {pets.length === 0 ? (
                <Text style={styles.subtitle}>
                  You need to add a pet first.
                </Text>
              ) : (
                <View style={chipStyles.container}>
                  {pets.map((pet) => {
                    const isSelected = selectedPet === pet.id;

                    return (
                      <TouchableOpacity
                        key={pet.id}
                        onPress={() => setSelectedPet(pet.id)}
                        activeOpacity={0.8}
                        style={[
                          chipStyles.option,
                          isSelected && chipStyles.selectedOption,
                        ]}
                      >
                        <Text
                          style={[
                            chipStyles.optionText,
                            isSelected && chipStyles.selectedOptionText,
                          ]}
                        >
                          {pet.name}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              )}
            </View>

            {/* Memory Photo */}
            <View style={styles.field}>
              <Text style={styles.label}>Memory Photo</Text>

              <TouchableOpacity
                onPress={pickImage}
                activeOpacity={0.8}
                style={[
                  photoStyles.photoBox,
                  image && photoStyles.photoBoxFilled,
                ]}
              >
                {image ? (
                  <Image
                    source={{ uri: image.uri }}
                    style={photoStyles.photo}
                    resizeMode="cover"
                  />
                ) : (
                  <>
                    <Ionicons
                      name="image-outline"
                      size={32}
                      color={colors.primary}
                    />

                    <Text style={photoStyles.photoHint}>
                      Tap to add a photo
                    </Text>
                  </>
                )}
              </TouchableOpacity>

              {/* Photo Actions */}
              <View style={photoStyles.photoActions}>
                <TouchableOpacity
                  onPress={takePhoto}
                  activeOpacity={0.8}
                  style={photoStyles.photoAction}
                >
                  <Ionicons name="camera" size={16} color={colors.primary} />
                  <Text style={photoStyles.photoActionText}>Take Photo</Text>
                </TouchableOpacity>

                {image && (
                  <TouchableOpacity
                    onPress={() => setImage(null)}
                    activeOpacity={0.8}
                    style={photoStyles.photoAction}
                  >
                    <Text
                      style={[
                        photoStyles.photoActionText,
                        photoStyles.removeText,
                      ]}
                    >
                      Remove Photo
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>

            {/* Title */}
            <View style={styles.field}>
              <Text style={styles.label}>
                Title <Text style={styles.required}>*</Text>
              </Text>

              <TextInput
                value={title}
                onChangeText={setTitle}
                placeholder="Give your memory a title"
                placeholderTextColor={colors.placeholder}
                style={styles.input}
              />
            </View>

            {/* Date */}
            <View style={styles.field}>
              <Text style={styles.label}>
                Date <Text style={styles.required}>*</Text>
              </Text>

              <TextInput
                value={entryDate}
                onChangeText={setEntryDate}
                placeholder="YYYY-MM-DD"
                placeholderTextColor={colors.placeholder}
                style={styles.input}
              />
            </View>

            {/* Description */}
            <View style={styles.field}>
              <Text style={styles.label}>Description</Text>

              <TextInput
                value={description}
                onChangeText={setDescription}
                placeholder="Write about this special moment..."
                placeholderTextColor={colors.placeholder}
                multiline
                textAlignVertical="top"
                style={[styles.input, styles.textArea]}
              />
            </View>

            {/* Mood */}
            <View style={styles.field}>
              <Text style={styles.label}>Mood</Text>

              <OptionPicker
                options={MOODS.map((mood) => mood.value)}
                selected={selectedMood}
                onSelect={(value) => setSelectedMood(value as Mood)}
              />
            </View>
          </View>

          {/* Save Button */}
          <TouchableOpacity
            onPress={handleSave}
            disabled={loading || pets.length === 0}
            activeOpacity={0.85}
            style={[
              styles.button,
              (loading || pets.length === 0) && styles.buttonDisabled,
            ]}
          >
            {loading ? (
              <ActivityIndicator color={colors.onAccent} />
            ) : (
              <>
                <Ionicons name="paw" size={18} color={colors.onAccent} />

                <Text style={styles.buttonText}>Add Memory</Text>
              </>
            )}
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
