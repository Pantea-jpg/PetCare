import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState, useEffect } from "react";
import {
  ActivityIndicator,
  Alert,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { signOut } from "../../services/auth.service";
import PawBackground from "../../components/PawBackground";
import { styles, switchColors } from "../../styles/settings.styles";
import { colors } from "../../theme";
import { REMINDERS_KEY } from "../../services/storage.service";



export default function SettingsScreen() {
  const [remindersEnabled, setRemindersEnabled] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const savedValue = await AsyncStorage.getItem(REMINDERS_KEY);

        if (savedValue !== null) {
          setRemindersEnabled(JSON.parse(savedValue));
        }
      } catch (error) {
        console.error("Error loading settings:", error);
      } finally {
        setLoading(false);
      }
    };

    loadSettings();
  }, []);

  const toggleReminders = async (value: boolean) => {
    setRemindersEnabled(value);

    try {
      await AsyncStorage.setItem(REMINDERS_KEY, JSON.stringify(value));
    } catch (error) {
      console.error("Error saving settings:", error);
      Alert.alert("Error", "Could not save reminder settings.");
    }
  };

  const handleLogout = async () => {
    const { error } = await signOut();

    if (error) {
      Alert.alert("Logout failed", error);
      return;
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.screen} edges={["top"]}>
      <PawBackground />

      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.hello}>Make it yours 💜</Text>
          <Text style={styles.title}>Settings ⚙️</Text>
          <Text style={styles.subtitle}>Choose how PetCare works for you</Text>
        </View>

        <Text style={styles.sectionLabel}>Preferences</Text>

        <View style={styles.settingRow}>
          <View style={styles.rowIcon}>
            <Ionicons
              name="notifications-outline"
              size={20}
              color={colors.primary}
            />
          </View>

          <View style={styles.rowText}>
            <Text style={styles.settingTitle}>Reminders</Text>
            <Text style={styles.description}>Enable or disable reminders</Text>
          </View>

          <Switch
            value={remindersEnabled}
            onValueChange={toggleReminders}
            trackColor={switchColors.track}
            thumbColor={switchColors.thumb}
          />
        </View>

        <TouchableOpacity
          style={styles.logoutButton}
          activeOpacity={0.75}
          onPress={handleLogout}
        >
          <Ionicons name="log-out-outline" size={20} color={colors.error} />
          <Text style={styles.logoutText}>Log out</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
