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
import { styles } from "../../styles/myPets.styles";
import { colors } from "../../theme";

export default function MyPetsScreen() {
  const { pets, loading, refreshPets } = usePets();

  const handlePetPress = (id: string) => {
    router.push(`/pets/${id}`);
  };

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
            <View style={styles.header}>
              <Text style={styles.hello}>Hello there 👋</Text>
              <Text style={styles.title}>My Pets 🐾</Text>
              <Text style={styles.subtitle}>Your little furry family</Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <View style={styles.emptyIcon}>
                <Ionicons name="paw" size={46} color={colors.primary} />
              </View>
              <Text style={styles.emptyTitle}>No pets yet 🐾</Text>
              <Text style={styles.emptyText}>
                Tap “Add Pet” to add your first furry friend.
              </Text>
            </View>
          }
          refreshing={loading}
          onRefresh={refreshPets}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}

      <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.85}
        onPress={() => router.push("/pets/new")}
      >
        <Ionicons name="add" size={22} color={colors.white} />
        <Text style={styles.fabText}>Add Pet</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
