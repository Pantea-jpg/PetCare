import { useCallback, useState } from "react";
import { Alert } from "react-native";
import { deleteDiaryEntry } from "../../services/diary.service";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import PawBackground from "../../components/PawBackground";
import DiaryCard from "../../components/diary/DiaryCard";
import { usePets } from "../../context/PetContext";
import { getDiaryEntries } from "../../services/diary.service";
import { styles } from "../../styles/diary.styles";
import { colors } from "../../theme";
import { DiaryEntry } from "../../types/models";

export default function DiaryScreen() {
  const router = useRouter();
  const { pets } = usePets();

  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const handleDeleteEntry = (entry: DiaryEntry) => {
    Alert.alert(
      "Delete Memory",
      "Are you sure you want to delete this memory?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              const { error } = await deleteDiaryEntry(
                entry.id,
                entry.image_path,
              );

              if (error) {
                throw new Error(error);
              }

              setEntries((currentEntries) =>
                currentEntries.filter((item) => item.id !== entry.id),
              );

              Alert.alert("Success", "Memory deleted successfully.");
            } catch (error) {
              console.error("Delete diary entry error:", error);

              Alert.alert(
                "Error",
                error instanceof Error
                  ? error.message
                  : "Couldn't delete this memory. Please try again.",
              );
            }
          },
        },
      ],
    );
  };

  const fetchDiaryEntries = useCallback(async (isActive?: () => boolean) => {
    try {
      setLoading(true);
      setError(null);

      const { data, error } = await getDiaryEntries();

      if (error) {
        throw new Error(error);
      }

      if (!isActive || isActive()) {
        setEntries(data);
      }
    } catch (error) {
      if (!isActive || isActive()) {
        setError(
          error instanceof Error ? error.message : "Failed to load the diary.",
        );
      }
    } finally {
      if (!isActive || isActive()) {
        setLoading(false);
      }
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      fetchDiaryEntries(() => isActive);

      return () => {
        isActive = false;
      };
    }, [fetchDiaryEntries]),
  );

  if (loading && entries.length === 0) {
    return (
      <SafeAreaView style={styles.screen} edges={["top"]}>
        <PawBackground />

        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
          <Text style={styles.stateText}>Loading memories...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (error && entries.length === 0) {
    return (
      <SafeAreaView style={styles.screen} edges={["top"]}>
        <PawBackground />

        <View style={styles.center}>
          <Ionicons
            name="alert-circle-outline"
            size={48}
            color={colors.error}
          />
          <Text style={styles.errorText}>{error}</Text>

          <TouchableOpacity
            onPress={() => fetchDiaryEntries()}
            activeOpacity={0.8}
            style={styles.retryButton}
          >
            <Text style={styles.retryText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <PawBackground />

      <FlatList
        data={entries}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const pet = pets.find((p) => p.id === item.pet_id);

          return (
            <DiaryCard
              entry={item}
              petName={pet?.name ?? "Unknown pet"}
              onDelete={handleDeleteEntry}
            />
          );
        }}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        refreshing={loading}
        onRefresh={() => fetchDiaryEntries()}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.hello}>Dear diary 💜</Text>
            <Text style={styles.title}>Pet Diary 📖</Text>
            <Text style={styles.subtitle}>
              Beautiful memories with your pets
            </Text>

            {error && <Text style={styles.inlineError}>{error}</Text>}
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Ionicons name="book-outline" size={44} color={colors.primary} />
            </View>

            <Text style={styles.emptyTitle}>No memories yet 🐾</Text>
            <Text style={styles.emptyText}>
              Start saving your favorite moments with your pets.
            </Text>
          </View>
        }
      />

      <TouchableOpacity
        onPress={() => router.push("/diary/new")}
        activeOpacity={0.85}
        style={styles.fab}
      >
        <Ionicons name="add" size={22} color={colors.onAccent} />
        <Text style={styles.fabText}>Add Memory</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
