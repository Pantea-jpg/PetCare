import AsyncStorage from "@react-native-async-storage/async-storage";

export const REMINDERS_KEY = "reminders_enabled";

export const getRemindersEnabled = async (): Promise<boolean> => {
  try {
    const value = await AsyncStorage.getItem(REMINDERS_KEY);

    if (value === null) {
      await AsyncStorage.setItem(REMINDERS_KEY, JSON.stringify(true));
      return true;
    }

    return JSON.parse(value) === true;
  } catch (error) {
    console.error("Error reading reminder settings:", error);
    return false;
  }
};
