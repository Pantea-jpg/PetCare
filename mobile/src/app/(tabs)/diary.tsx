import { useCallback, useMemo, useState } from "react";
import {
  Alert,
  View,
  Text,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  TextInput,
  ScrollView,
} from "react-native";

import { useFocusEffect, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import PawBackground from "../../components/PawBackground";
import DiaryCard from "../../components/diary/DiaryCard";

import { usePets } from "../../context/PetContext";
import {
  deleteDiaryEntry,
  getDiaryEntries,
} from "../../services/diary.service";

import { styles } from "../../styles/diary.styles";
import { colors } from "../../theme";
import { DiaryEntry, Mood, MOODS } from "../../types/models";
import { FilterChip } from "../../components/ui/FilterChip";


export default function DiaryScreen() {
  const router = useRouter();
  const { pets } = usePets();

  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Search and filters
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPet, setSelectedPet] = useState<string | null>(null);
  const [selectedMood, setSelectedMood] = useState<Mood | null>(null);

  // Delete diary entry
  const handleDeleteEntry = (entry: DiaryEntry) => {
    Alert.alert(
      "Delete Memory",
      "Are you sure you want to delete this memory?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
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

  // Fetch diary entries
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

  // Refresh diary whenever screen gets focus
  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      fetchDiaryEntries(() => isActive);

      return () => {
        isActive = false;
      };
    }, [fetchDiaryEntries]),
  );

  // Filter diary entries
  const filteredEntries = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return entries.filter((entry) => {
      const matchesSearch =
        !query ||
        entry.title.toLowerCase().includes(query) ||
        (entry.description?.toLowerCase().includes(query) ?? false);

      const matchesPet = !selectedPet || entry.pet_id === selectedPet;

      const matchesMood = !selectedMood || entry.mood === selectedMood;

      return matchesSearch && matchesPet && matchesMood;
    });
  }, [entries, searchQuery, selectedPet, selectedMood]);

  // Check active filters
  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedPet !== null ||
    selectedMood !== null;

  // Clear all filters
  const clearFilters = () => {
    setSearchQuery("");
    setSelectedPet(null);
    setSelectedMood(null);
  };

  // Initial loading state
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

  // Error state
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
        keyboardShouldPersistTaps="handled"
        data={filteredEntries}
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

            {/* Search and filters are visible only when entries exist */}
            {entries.length > 0 && (
              <>
                {/* Search */}
                <View style={styles.search}>
                  <Ionicons
                    name="search-outline"
                    size={20}
                    color={colors.textSecondary}
                  />

                  <TextInput
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    placeholder="Search memories..."
                    placeholderTextColor={colors.placeholder}
                    style={styles.searchInput}
                  />

                  {searchQuery.length > 0 && (
                    <TouchableOpacity
                      onPress={() => setSearchQuery("")}
                      activeOpacity={0.7}
                      style={styles.searchClear}
                    >
                      <Ionicons
                        name="close-circle"
                        size={20}
                        color={colors.textSecondary}
                      />
                    </TouchableOpacity>
                  )}
                </View>

                {/* Pet filter */}
                <ScrollView
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  style={styles.filterRow}
                  contentContainerStyle={styles.filterRowContent}
                  keyboardShouldPersistTaps="handled"
                >
                  <FilterChip
                    label="All pets"
                    selected={!selectedPet}
                    onPress={() => setSelectedPet(null)}
                  />

                  {pets.map((pet) => (
                    <FilterChip
                      key={pet.id}
                      label={pet.name}
                      selected={selectedPet === pet.id}
                      onPress={() =>
                        setSelectedPet(selectedPet === pet.id ? null : pet.id)
                      }
                    />
                  ))}
                </ScrollView>

                {/* Mood filter */}
                <ScrollView
                  keyboardShouldPersistTaps="handled"
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  style={styles.filterRow}
                  contentContainerStyle={styles.filterRowContent}
                >
                  <FilterChip
                    label="All moods"
                    selected={!selectedMood}
                    onPress={() => setSelectedMood(null)}
                  />

                  {MOODS.map((mood) => (
                    <FilterChip
                      key={mood.value}
                      label={`${mood.label} ${mood.emoji}`}
                      selected={selectedMood === mood.value}
                      onPress={() =>
                        setSelectedMood(
                          selectedMood === mood.value ? null : mood.value,
                        )
                      }
                    />
                  ))}
                </ScrollView>

                {/* Results and clear filters */}
                <View style={styles.results}>
                  <Text style={styles.resultsText}>
                    {filteredEntries.length}{" "}
                    {filteredEntries.length === 1 ? "memory" : "memories"}
                  </Text>

                  {hasActiveFilters && (
                    <TouchableOpacity
                      onPress={clearFilters}
                      activeOpacity={0.7}
                      style={styles.clearButton}
                    >
                      <Text style={styles.clearText}>Clear filters</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </>
            )}
          </View>
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <Ionicons
                name={hasActiveFilters ? "search-outline" : "book-outline"}
                size={44}
                color={colors.primary}
              />
            </View>

            <Text style={styles.emptyTitle}>
              {hasActiveFilters ? "No results found 🔍" : "No memories yet 🐾"}
            </Text>

            <Text style={styles.emptyText}>
              {hasActiveFilters
                ? "Try changing your search or filters."
                : "Start saving your favorite moments with your pets."}
            </Text>

            {hasActiveFilters && (
              <TouchableOpacity
                onPress={clearFilters}
                activeOpacity={0.8}
                style={styles.retryButton}
              >
                <Text style={styles.retryText}>Clear filters</Text>
              </TouchableOpacity>
            )}
          </View>
        }
      />

      {/* Add memory button */}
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
