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
import {
  requestNotificationPermission,
  cancelAllNotifications,
  rescheduleVaccinationReminders,
} from "../../services/notifications.service";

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
    try {
      if (value) {
        const granted = await requestNotificationPermission();

        if (!granted) {
          setRemindersEnabled(false);

          await AsyncStorage.setItem(REMINDERS_KEY, JSON.stringify(false));

          Alert.alert(
            "Permission required",
            "Please allow notifications in your device settings to enable reminders.",
          );

          return;
        }

        setRemindersEnabled(true);

        await AsyncStorage.setItem(REMINDERS_KEY, JSON.stringify(true));

        await rescheduleVaccinationReminders();
      } else {
        setRemindersEnabled(false);

        await AsyncStorage.setItem(REMINDERS_KEY, JSON.stringify(false));

        await cancelAllNotifications();
      }
    } catch (error) {
      console.error("Error updating reminders:", error);

      Alert.alert("Error", "Could not update reminder settings.");
    }
  };

  const handleLogout = async () => {
    try {
      const { error } = await signOut();

      if (error) {
        Alert.alert("Logout failed", error);
        return;
      }

      await cancelAllNotifications();
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : "Logout failed.",
      );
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
