import { useState } from "react";
import { Platform, Text, TouchableOpacity, View } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Ionicons } from "@expo/vector-icons";

import { colors } from "../../theme";
import { getLocalDate, parseLocalDate } from "../../utils/date";
import { styles } from "./DateField.styles";

interface DateFieldProps {
  value: string;
  onChange: (date: string) => void;
  minimumDate?: Date;
  maximumDate?: Date;
  placeholder?: string;
  clearable?: boolean;
}

export default function DateField({
  value,
  onChange,
  minimumDate,
  maximumDate,
  placeholder = "Select date",
  clearable = false,
}: DateFieldProps) {
  const [showPicker, setShowPicker] = useState(false);

  const selectedDate = value ? parseLocalDate(value) : new Date();

  const handleValueChange = (_event: unknown, date?: Date) => {
    if (Platform.OS === "android") {
      setShowPicker(false);
    }

    if (date) {
      onChange(getLocalDate(date));
    }
  };

  const handleDismiss = () => {
    setShowPicker(false);
  };

  return (
    <View>
      <View style={styles.field}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => setShowPicker((prev) => !prev)}
          style={styles.dateButton}
        >
          <Ionicons name="calendar-outline" size={19} color={colors.primary} />

          <Text style={[styles.dateText, !value && styles.placeholder]}>
            {value || placeholder}
          </Text>
        </TouchableOpacity>

        {clearable && value !== "" && (
          <TouchableOpacity
            onPress={() => onChange("")}
            style={styles.clearButton}
            activeOpacity={0.7}
          >
            <Ionicons name="close-circle" size={20} color={colors.textMuted} />
          </TouchableOpacity>
        )}
      </View>

      {showPicker && (
        <DateTimePicker
          value={selectedDate}
          mode="date"
          display={Platform.OS === "ios" ? "inline" : "default"}
          minimumDate={minimumDate}
          maximumDate={maximumDate}
          onValueChange={handleValueChange}
          onDismiss={handleDismiss}
        />
      )}
    </View>
  );
}
