import {
  Pressable,
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
} from "react-native";
import AppText from "./AppText";
import { ComponentProps, ComponentRef, useRef, useState } from "react";
import { Colors } from "../../colors";
import { MaterialIcons } from "@expo/vector-icons";
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

type IconName = ComponentProps<typeof MaterialIcons>["name"];

type AppInputFieldProps = TextInputProps & {
  label?: string;
  placeholderText?: string;
  icon?: IconName;
};

export default function AppInputField({
  label,
  placeholderText,
  icon,
  onFocus,
  onBlur,
  style,
  value,
  ...props
}: AppInputFieldProps) {
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const progress = useSharedValue(0);
  const animatedBorderStyle = useAnimatedStyle(() => ({
    borderColor: interpolateColor(
      progress.value,
      [0, 1],
      [Colors.border, Colors.primary],
    ),
  }));

  return (
    <View style={styles.wrapper}>
      {label && <AppText style={styles.label}>{label}</AppText>}
      <Animated.View style={[styles.container, animatedBorderStyle]}>
        <Pressable
          style={styles.pressable}
          onPress={() => inputRef.current?.focus()}
        >
          {icon && (
            <MaterialIcons name={icon} size={24} color={Colors.textMuted} />
          )}
          <TextInput
            ref={inputRef}
            {...props}
            onFocus={(e) => {
              progress.value = withTiming(1, { duration: 100 });
              onFocus?.(e);
            }}
            onBlur={(e) => {
              progress.value = withTiming(0, { duration: 100 });
              onBlur?.(e);
            }}
            value={value}
            placeholder={placeholderText ?? props.placeholder}
            placeholderTextColor={Colors.textMuted}
            style={[styles.input, style]}
          />
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { width: "100%" },
  container: {
    borderWidth: 1.5,
    borderRadius: 12,
    height: 52,
  },
  pressable: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    gap: 10,
  },
  label: {
    color: Colors.textSecondary,
    fontSize: 17,
    marginBottom: 10,
  },
  input: {
    flex: 1,
    minWidth: 0,
    alignSelf: "stretch",
    paddingVertical: 0,
    textAlignVertical: "center",
    color: Colors.textPrimary,
    fontSize: 16,
  },
});
