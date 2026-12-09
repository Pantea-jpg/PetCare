import { View, Text, TouchableOpacity } from "react-native";
import { styles } from "./OptionPicker.styles";

interface OptionPickerProps {
  options: readonly string[];
  selected: string | null;
  onSelect: (value: string) => void;
}

export default function OptionPicker({
  options,
  selected,
  onSelect,
}: OptionPickerProps) {
  return (
    <View style={styles.container}>
      {options.map((option) => {
        const isSelected = selected === option;

        return (
          <TouchableOpacity
            key={option}
            style={[styles.option, isSelected && styles.selectedOption]}
            activeOpacity={0.8}
            onPress={() => onSelect(option)}
          >
            <Text
              style={[
                styles.optionText,
                isSelected && styles.selectedOptionText,
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
