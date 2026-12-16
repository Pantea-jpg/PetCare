import { useLocalSearchParams, router, Stack } from "expo-router";

import { ActivityIndicator, Alert, Text, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";

import { usePets } from "../../../context/PetContext";

import PetForm, { PetFormValues } from "../../../components/pet/PetForm";



import {
  uploadPetImage,
  deletePetImage,
  getPetImageUrl,
} from "../../../services/petImages.service";

import { styles } from "../../../styles/petDetails.styles";
import { colors } from "../../../theme";
import { SelectedImage } from "../../../hooks/useImagePicker";

export default function EditPetScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { pets, editPet, loading } = usePets();

  const pet = pets.find((p) => p.id === id);

  if (loading && !pet) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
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

  const handleEditPet = async (
    values: PetFormValues,
    image: SelectedImage | null,
  ) => {
    const oldImagePath = pet.image_path;

    let newImagePath = oldImagePath;
    let uploadedImagePath: string | null = null;

    try {
      // Upload the new image if one was selected.
      if (image) {
        const { data, error } = await uploadPetImage(image.uri, image.mimeType);

        if (error || !data) {
          throw new Error(error || "Couldn't upload the new photo.");
        }

        newImagePath = data;
        uploadedImagePath = data;
      }

      // Update pet information in the database.
      await editPet(pet.id, {
        ...values,
        image_path: newImagePath,
      });
    } catch (error) {
      // If updating the pet fails, remove the newly uploaded image.
      if (uploadedImagePath) {
        try {
          const cleanup = await deletePetImage(uploadedImagePath);

          if (cleanup.error) {
            console.error("Failed to clean up uploaded photo:", cleanup.error);
          }
        } catch (cleanupError) {
          console.error("Photo cleanup error:", cleanupError);
        }
      }

      throw error;
    }

    // Delete the old image only after the pet update succeeds.
    let oldImageDeleteError: string | null = null;

    if (image && oldImagePath && oldImagePath !== newImagePath) {
      try {
        const result = await deletePetImage(oldImagePath);

        oldImageDeleteError = result.error;
      } catch (error) {
        oldImageDeleteError =
          error instanceof Error
            ? error.message
            : "Couldn't delete the old photo.";

        console.error("Old photo deletion error:", error);
      }
    }

    Alert.alert(
      "Success",
      oldImageDeleteError
        ? "Pet updated successfully, but the old photo couldn't be deleted."
        : "Pet updated successfully!",
      [
        {
          text: "OK",
          onPress: () => router.back(),
        },
      ],
    );
  };

  return (
    <>
      <Stack.Screen options={{ title: `Edit ${pet.name}` }} />

      <PetForm
        initialValues={{
          name: pet.name,
          species: pet.species,
          breed: pet.breed,
          gender: pet.gender,
          birth_date: pet.birth_date,
          weight_kg: pet.weight_kg,
          notes: pet.notes,
        }}
        initialImageUrl={getPetImageUrl(pet.image_path)}
        title="Edit Pet 🐾"
        buttonText="Save Changes"
        onSubmit={handleEditPet}
      />
    </>
  );
}
