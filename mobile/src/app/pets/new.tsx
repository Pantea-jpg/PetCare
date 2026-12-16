import { Alert } from "react-native";
import { router } from "expo-router";

import PetForm, { PetFormValues } from "../../components/pet/PetForm";

import { usePets } from "../../context/PetContext";
import { NewPet } from "../../types/models";

import {
  uploadPetImage,
  deletePetImage,
} from "../../services/petImages.service";
import { SelectedImage } from "../../hooks/useImagePicker";

export default function NewPetScreen() {
  const { addPet } = usePets();

  const handleAddPet = async (
    values: PetFormValues,
    image: SelectedImage | null,
  ) => {
    let uploadedImagePath: string | null = null;

    try {
      if (image) {
        const { data, error } = await uploadPetImage(image.uri, image.mimeType);

        if (error || !data) {
          throw new Error(error || "Couldn't upload pet image.");
        }

        uploadedImagePath = data;
      }

      const newPet: NewPet = {
        ...values,
        image_path: uploadedImagePath,
      };

      await addPet(newPet);
    } catch (error) {
      if (uploadedImagePath) {
        try {
          const cleanup = await deletePetImage(uploadedImagePath);

          if (cleanup.error) {
            console.error(
              "Failed to clean up uploaded pet image:",
              cleanup.error,
            );
          }
        } catch (cleanupError) {
          console.error("Pet image cleanup error:", cleanupError);
        }
      }

      throw error;
    }

    Alert.alert("Success", "Your pet has been added successfully!", [
      {
        text: "OK",
        onPress: () => router.back(),
      },
    ]);
  };

  return (
    <PetForm
      title="Add a New Pet 🐾"
      buttonText="Add Pet"
      onSubmit={handleAddPet}
    />
  );
}
