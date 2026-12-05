import React, { useEffect } from "react";
import {
  Platform,
  Pressable,
  StyleSheet,
  ViewStyle,
  StyleProp,
} from "react-native";
import Animated, {
  Easing,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";

import { colors } from "../theme";

type SwitchProps = {
  value: boolean;
  onValueChange: (next: boolean) => void;
  disabled?: boolean;
  activeColor?: string;
  inactiveColor?: string;
  width?: number;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
  testID?: string;
};

const BASE_WIDTH = 51;
const BASE_HEIGHT = 31;
const BASE_PADDING = 2;

export function Switch({
  value,
  onValueChange,
  disabled = false,
  activeColor = colors.BorderFocused,
  inactiveColor = colors.BorderStrong,
  width = BASE_WIDTH,
  style,
  accessibilityLabel,
  testID,
}: SwitchProps) {
  const scale = width / BASE_WIDTH;
  const height = BASE_HEIGHT * scale;
  const padding = BASE_PADDING * scale;
  const thumbSize = height - padding * 2;
  const thumbStretch = thumbSize * 0.18;
  const travel = width - thumbSize - padding * 2;

  const progress = useSharedValue(value ? 1 : 0);
  const pressed = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(value ? 1 : 0, {
      duration: 220,
      easing: Easing.out(Easing.cubic),
    });
  }, [value, progress]);

  const animatePress = (to: number) => {
    pressed.value = withTiming(to, {
      duration: 120,
      easing: Easing.out(Easing.quad),
    });
  };

  const trackStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      progress.value,
      [0, 1],
      [inactiveColor, activeColor],
    ),
  }));

  const thumbStyle = useAnimatedStyle(() => {
    const stretch = pressed.value * thumbStretch;
    return {
      width: thumbSize + stretch,
      // When on, keep the stretched thumb's right edge pinned to the track edge.
      transform: [{ translateX: progress.value * (travel - stretch) }],
    };
  });

  return (
    <Pressable
      onPress={() => onValueChange(!value)}
      onPressIn={() => animatePress(1)}
      onPressOut={() => animatePress(0)}
      disabled={disabled}
      hitSlop={8}
      accessibilityRole="switch"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ checked: value, disabled }}
      testID={testID}
      style={style}
    >
      <Animated.View
        style={[
          styles.track,
          {
            width,
            height,
            borderRadius: height / 2,
            padding,
            opacity: disabled ? 0.45 : 1,
          },
          trackStyle,
        ]}
      >
        <Animated.View
          style={[
            styles.thumb,
            { height: thumbSize, borderRadius: thumbSize / 2 },
            thumbStyle,
          ]}
        />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  track: {
    justifyContent: "center",
  },
  thumb: {
    backgroundColor: colors.TextPrimary,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
      },
      android: { elevation: 3 },
    }),
  },
});

export default Switch;
