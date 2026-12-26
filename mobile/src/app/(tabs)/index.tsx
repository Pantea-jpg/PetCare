import { router } from "expo-router";

import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";

import PetCard from "../../components/pet/PetCard";
import PawBackground from "../../components/PawBackground";

import { usePets } from "../../context/PetContext";
import { useAuth } from "../../context/AuthContext";

import { styles } from "../../styles/myPets.styles";
import { colors } from "../../theme";
import DashboardSummary from "../../components/ui/DashboardSummary";
import { useDashboard } from "../../hooks/useDashboard";

export default function MyPetsScreen() {
  const { pets, loading, error, refreshPets } = usePets();
  const { session } = useAuth();

  const {
    vaccinations,
    diaryEntries,
    loading: dashboardLoading,
    error: dashboardError,
    refresh: refreshDashboard,
  } = useDashboard();

  const handlePetPress = (id: string) => {
    router.push(`/pets/${id}`);
  };

  const refreshAll = async () => {
    await Promise.all([refreshPets(), refreshDashboard()]);
  };

  const renderError = () => (
    <View style={styles.empty}>
      <View style={styles.emptyIcon}>
        <Ionicons
          name="cloud-offline-outline"
          size={46}
          color={colors.primary}
        />
      </View>

      <Text style={styles.emptyTitle}>Couldn't load your pets</Text>

      <Text style={styles.emptyText}>
        {error || "Something went wrong. Please try again."}
      </Text>

      <TouchableOpacity
        onPress={refreshAll}
        activeOpacity={0.8}
        style={styles.retryButton}
      >
        <Text style={styles.retryText}>Try Again</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <PawBackground />

      {loading && pets.length === 0 ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      ) : (
        <FlatList
          data={pets}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <PetCard pet={item} onPress={handlePetPress} />
          )}
          ListHeaderComponent={
            <View>
              {pets.length > 0 && (
                <DashboardSummary
                  name={session?.user.user_metadata?.name || "there"}
                  pets={pets}
                  vaccinations={vaccinations}
                  diaryEntries={diaryEntries}
                  loading={dashboardLoading}
                  error={dashboardError}
                />
              )}

              <View style={styles.header}>
                <Text
                  style={pets.length > 0 ? styles.sectionTitle : styles.title}
                >
                  My Pets 🐾
                </Text>

                <Text style={styles.subtitle}>Your little furry family</Text>
              </View>

              {/* Show refresh errors even when pets are already displayed. */}
              {error && pets.length > 0 && (
                <View style={styles.errorBanner}>
                  <Text style={styles.errorBannerText}>{error}</Text>

                  <TouchableOpacity
                    onPress={refreshAll}
                    activeOpacity={0.8}
                    style={styles.errorBannerButton}
                  >
                    <Text style={styles.errorBannerButtonText}>Try Again</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>
          }
          ListEmptyComponent={
            error ? (
              renderError()
            ) : (
              <View style={styles.empty}>
                <View style={styles.emptyIcon}>
                  <Ionicons name="paw" size={46} color={colors.primary} />
                </View>

                <Text style={styles.emptyTitle}>No pets yet 🐾</Text>

                <Text style={styles.emptyText}>
                  Tap “Add Pet” to add your first furry friend.
                </Text>
              </View>
            )
          }
          refreshing={loading || dashboardLoading}
          onRefresh={refreshAll}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}

      <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.85}
        onPress={() => router.push("/pets/new")}
      >
        <Ionicons name="add" size={22} color={colors.onAccent} />

        <Text style={styles.fabText}>Add Pet</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
