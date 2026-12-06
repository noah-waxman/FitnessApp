import { Pressable, StyleSheet, Text, View } from "react-native";
import { Colors } from "../../colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import AppText from "../components/AppText";
import AppButton from "../components/AppButton";
import { useRouter } from "expo-router";
import AppInputField from "../components/AppInputField";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";

export default function CreateAccount() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <KeyboardAwareScrollView
      bottomOffset={20}
      keyboardShouldPersistTaps="handled"
    >
      <View
        style={[
          styles.body,
          { paddingTop: insets.top, paddingBottom: insets.bottom },
        ]}
      >
        <View style={styles.registerSection}>
          <AppInputField placeholderText="Email"></AppInputField>
          <AppInputField placeholderText="Password"></AppInputField>
          <AppButton>Create an Account</AppButton>
        </View>
      </View>
    </KeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    paddingHorizontal: 35,
    justifyContent: "space-between",
    backgroundColor: Colors.background,
    // backgroundImage:
    //   "radial-gradient(circle at 100% 0%, rgba(124,77,255,0.45) 0%, rgba(124,77,255,0.12) 35%, transparent 65%)",
  },
  hero: {
    flex: 1,
    justifyContent: "center",
  },
  wordmark: {
    fontSize: 44,
    fontWeight: "800",
    color: Colors.textPrimary,
    letterSpacing: -1,
  },
  wordmarkAccent: {
    color: Colors.primary,
  },
  tagline: {
    marginTop: 8,
    fontSize: 17,
    color: Colors.textSecondary, // or textPrimary at ~60% opacity
  },
  actions: {
    paddingBottom: 30,
  },
  logo: {
    alignSelf: "center",
  },
  title: {
    fontSize: 30,
    fontWeight: "300",
    marginBottom: 20,
    color: Colors.textPrimary,
  },
  caption: {
    color: Colors.textPrimary,
    fontSize: 17,
    fontWeight: "400",
    textAlign: "center",
  },
  btn: {
    backgroundColor: Colors.primary,
  },
  registerSection: {
    flexDirection: "column",
    gap: 15,
  },
});
