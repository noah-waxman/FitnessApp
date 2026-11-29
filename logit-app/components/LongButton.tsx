import { useCallback, useRef } from "react";
import {
  Animated,
  Pressable,
  StyleProp,
  StyleSheet,
  ViewStyle,
} from "react-native";
import { AppText } from "./AppText";

type LongButtonProps = {
  text: string;
  color: string;
  textColor: string;
  radius?: number;
  onPress?: () => void | Promise<void>;
  style?: StyleProp<ViewStyle>;
  disabled?: boolean;
  debounceMs?: number;
};

export default function LongButton({
  text,
  color,
  textColor,
  radius = 10,
  onPress,
  style,
  disabled = false,
  debounceMs = 600,
}: LongButtonProps) {
  const scale = useRef(new Animated.Value(1)).current;
  const locked = useRef(false);

  const handlePress = useCallback(async () => {
    if (locked.current || disabled) return;
    locked.current = true;

    try {
      await onPress?.();
    } finally {
      // Keep it locked briefly after the handler finishes
      setTimeout(() => {
        locked.current = false;
      }, debounceMs);
    }
  }, [onPress, disabled, debounceMs]);

  const pressIn = () => {
    if (disabled) return;
    Animated.spring(scale, {
      toValue: 0.96,
      speed: 40,
      bounciness: 6,
      useNativeDriver: true,
    }).start();
  };

  const pressOut = () => {
    Animated.spring(scale, {
      toValue: 1,
      speed: 50,
      bounciness: 0,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable
      onPressIn={pressIn}
      onPressOut={pressOut}
      onPress={handlePress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      style={style}
    >
      <Animated.View
        style={[
          styles.button,
          {
            backgroundColor: color,
            borderRadius: radius,
            transform: [{ scale }],
            opacity: disabled ? 0.5 : 1,
          },
        ]}
      >
        <AppText style={[styles.text, { color: textColor }]}>{text}</AppText>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignSelf: "stretch",
    alignItems: "center",
    paddingHorizontal: 30,
    paddingVertical: 15,
    elevation: 5,
  },
  text: {
    fontWeight: "bold",
    fontSize: 16,
  },
});
