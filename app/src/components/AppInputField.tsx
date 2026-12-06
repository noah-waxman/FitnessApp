import { StyleSheet, TextInput, View } from "react-native";
import AppText from "./AppText";
import { useState } from "react";
import { Colors } from "../../colors";

type AppInputFieldProps = {
  label?: string;
  placeholderText?: string;
};

//TODO: animate border opacity when focused/unfocused

export default function AppInputField({
  label,
  placeholderText,
}: AppInputFieldProps) {
  const [isFocused, setIsFocused] = useState<boolean>(false);

  const getBorderColor = () => {
    if (isFocused) return Colors.primary;
    return Colors.border;
  };
  return (
    <View style={styles.wrapper}>
      {label && <AppText style={styles.label}>{label}</AppText>}
      <View
        style={[
          styles.container,
          isFocused && styles.focusedBorder,
          { borderColor: getBorderColor() },
        ]}
      >
        <TextInput
          onFocus={() => {
            setIsFocused(true);
          }}
          onBlur={() => {
            setIsFocused(false);
          }}
          placeholder={placeholderText}
          placeholderTextColor={Colors.textMuted}
          style={[styles.inputContainer]}
        ></TextInput>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { width: "100%" },
  container: { borderWidth: 1.5, borderRadius: 12, paddingVertical: 5 },
  focusedBorder: { borderWidth: 2 },
  label: {
    color: Colors.textSecondary,
    fontSize: 17,
    marginBottom: 10,
  },
  inputContainer: {
    paddingHorizontal: 14,
    color: Colors.textPrimary,
    fontSize: 16,
  },
});
