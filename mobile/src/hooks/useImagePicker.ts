import { useState } from "react";
import { Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";

export interface SelectedImage {
  uri: string;
  mimeType: string;
}

export const useImagePicker = (aspect: [number, number]) => {
  const [image, setImage] = useState<SelectedImage | null>(null);

  const pickImage = async () => {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Permission required",
          "Please allow access to your photos.",
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect,
        quality: 0.8,
      });

      if (!result.canceled && result.assets.length > 0) {
        const asset = result.assets[0];

        setImage({
          uri: asset.uri,
          mimeType: asset.mimeType ?? "image/jpeg",
        });
      }
    } catch (error) {
      console.error("Image picker error:", error);
      Alert.alert(
        "Error",
        "Couldn't open your photo gallery. Please try again.",
      );
    }
  };

  const takePhoto = async () => {
    try {
      const permission = await ImagePicker.requestCameraPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Permission required",
          "Please allow access to your camera.",
        );
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect,
        quality: 0.8,
      });

      if (!result.canceled && result.assets.length > 0) {
        const asset = result.assets[0];

        setImage({
          uri: asset.uri,
          mimeType: asset.mimeType ?? "image/jpeg",
        });
      }
    } catch (error) {
      console.error("Camera error:", error);
      Alert.alert("Error", "Couldn't open your camera. Please try again.");
    }
  };

  return {
    image,
    setImage,
    pickImage,
    takePhoto,
  };
};
