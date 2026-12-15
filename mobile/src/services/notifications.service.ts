import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import { getAllVaccinations } from "./vaccinations.service";

export const requestNotificationPermission = async (): Promise<boolean> => {
  if (Platform.OS === "web") return false;

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("vaccinations", {
      name: "Vaccination Reminders",
      importance: Notifications.AndroidImportance.HIGH,
      sound: "default",
    });
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();

  let finalStatus = existingStatus;

  if (existingStatus !== "granted") {
    const { status } = await Notifications.requestPermissionsAsync();
    finalStatus = status;
  }

  return finalStatus === "granted";
};

export const hasNotificationPermission = async (): Promise<boolean> => {
  if (Platform.OS === "web") return false;

  const { status } = await Notifications.getPermissionsAsync();

  return status === "granted";
};

export const cancelAllNotifications = async (): Promise<void> => {
  if (Platform.OS === "web") return;

  await Notifications.cancelAllScheduledNotificationsAsync();
};

export const rescheduleVaccinationReminders = async (): Promise<void> => {
  if (Platform.OS === "web") return;

  await cancelAllNotifications();

  const hasPermission = await requestNotificationPermission();

  if (!hasPermission) return;

  const { data, error } = await getAllVaccinations();

  if (error) {
    throw new Error(error);
  }

  const now = new Date();

  for (const vaccination of data) {
    if (!vaccination.next_due_date) continue;

    const [year, month, day] = vaccination.next_due_date.split("-").map(Number);

    const dueDate = new Date(year, month - 1, day);

    if (
      Number.isNaN(dueDate.getTime()) ||
      dueDate.getFullYear() !== year ||
      dueDate.getMonth() !== month - 1 ||
      dueDate.getDate() !== day
    ) {
      continue;
    }

    const notificationDate = new Date(year, month - 1, day - 1, 9, 0, 0);

    if (notificationDate <= now) continue;

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Vaccination Reminder 💉",
        body: `Tomorrow is the due date for ${vaccination.name} vaccination!`,
        sound: "default",
        data: {
          vaccinationId: vaccination.id,
        },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: notificationDate,
        channelId: "vaccinations",
      },
    });
  }
};
