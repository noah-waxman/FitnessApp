import { Text, TextProps, StyleSheet } from "react-native";
import { Colors } from "../../colors";

export default function AppText({ children, ...rest }: TextProps) {
  return (
    <Text style={styles.base} {...rest}>
      {children as string}
    </Text>
  );
}

const styles = StyleSheet.create({
  base: {
    fontFamily: "Inter",
    fontSize: 16,
    color: Colors.textPrimary,
  },
});
