import { Alert } from "react-native";
import { router } from "expo-router";

import PetForm, {
  PetFormImage,
  PetFormValues,
} from "../../components/pet/PetForm";

import { usePets } from "../../context/PetContext";
import { NewPet } from "../../types/models";
import { uploadPetImage } from "../../services/petImages.service";

export default function NewPetScreen() {
  const { addPet } = usePets();

  const handleAddPet = async (
    values: PetFormValues,
    image: PetFormImage | null,
  ) => {
    let imagePath: string | null = null;

    if (image) {
      const { data, error } = await uploadPetImage(image.uri, image.mimeType);

      if (error) {
        throw new Error(error);
      }

      imagePath = data;
    }

    const newPet: NewPet = {
      ...values,
      image_path: imagePath,
    };

    await addPet(newPet);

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
