import {
  Pressable,
  PressableProps,
  StyleProp,
  TextStyle,
  StyleSheet,
  GestureResponderEvent,
} from "react-native";
import AppText from "./AppText";
import { Colors } from "../../colors";
import { useEffect, useRef, useState } from "react";

type AppButtonProps = PressableProps & {
  textStyle?: StyleProp<TextStyle>;
};

export default function AppButton({
  children,
  onPress,
  textStyle,
  ...rest
}: AppButtonProps) {
  const [isDisabled, setIsDisabled] = useState<boolean>(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const handlePress = (e: GestureResponderEvent) => {
    setIsDisabled(true);
    onPress?.(e);
    timer.current = setTimeout(() => setIsDisabled(false), 1000);
  };

  useEffect(() => {
    // Clean up
    return () => {
      clearTimeout(timer.current);
    };
  }, []);

  return (
    <Pressable
      disabled={isDisabled}
      style={styles.btn}
      onPress={handlePress}
      {...rest}
    >
      <AppText style={[styles.text, textStyle]}>{children as string}</AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  text: {
    color: Colors.textPrimary,
    fontSize: 20,
    fontWeight: "500",
  },
  btn: {
    backgroundColor: Colors.primary,
    borderRadius: 6,
    paddingVertical: 10,
    alignItems: "center",
  },
});
