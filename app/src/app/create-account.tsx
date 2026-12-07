import { Pressable, StyleSheet, Text, View } from "react-native";
import { Colors } from "../../colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import AppText from "../components/AppText";
import AppButton from "../components/AppButton";
import { useRouter } from "expo-router";
import AppInputField from "../components/AppInputField";
import { KeyboardAwareScrollView } from "react-native-keyboard-controller";
import { useState } from "react";
import { MaterialIcons } from "@expo/vector-icons";
import { registerUser } from "../../api";

export default function CreateAccount() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [emailText, setEmailText] = useState<string>("");
  const [passwordText, setPasswordText] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [isRegistering, setIsRegistering] = useState<boolean>(false);
  const canSubmit =
    emailText.trim() !== "" && passwordText !== "" && !isRegistering;

  const handleRegister = async () => {
    if (!canSubmit) return;
    setError(null);
    setIsRegistering(true);
    try {
      const registerUserPayload = await registerUser({
        email: emailText,
        password: passwordText,
      });
      router.push({
        pathname: "/login-account",
        params: { success: "true", userEmail: emailText },
      });
    } catch (e) {
      console.log("register failed:", e);
      setError((e as Error).message);
    } finally {
      setIsRegistering(false);
    }
  };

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
        <View style={styles.hero}>
          <View style={styles.heroLeft}>
            <AppButton style={undefined} onPress={() => router.dismiss()}>
              <MaterialIcons
                name="chevron-left"
                size={42}
                color={Colors.textPrimary}
              ></MaterialIcons>
            </AppButton>
          </View>
          <View style={styles.heroRight}>
            <AppText style={styles.wordmark}>
              CalsPerGram<AppText style={styles.wordmarkAccent}>.</AppText>
            </AppText>
          </View>
        </View>
        <AppText style={styles.title}>Create an Account</AppText>
        <View style={styles.registerSection}>
          <AppInputField
            placeholderText="Email"
            icon="mail-outline"
            value={emailText}
            onChangeText={setEmailText}
          />
          <AppInputField
            placeholderText="Password"
            icon="lock-outline"
            value={passwordText}
            onChangeText={setPasswordText}
          />
          {error !== null && (
            <View style={[styles.alertBase, styles.alertError]}>
              <AppText style={styles.alertTextError}>{error}</AppText>
            </View>
          )}
          <AppButton
            style={styles.btn}
            textStyle={[styles.btnText, !canSubmit && styles.btnDisabled]}
            onPress={handleRegister}
            disabled={!canSubmit}
          >
            Create an Account
          </AppButton>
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
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },
  heroLeft: {},
  heroRight: {
    position: "absolute",
    left: 0,
    right: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  wordmark: {
    textAlign: "center",
    fontSize: 25,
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
    marginTop: 30,
    fontSize: 30,
    fontWeight: "500",
    textAlign: "center",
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
    marginTop: 15,
    backgroundColor: Colors.primary,
    alignItems: "center",
    borderRadius: 6,
    paddingVertical: 10,
  },
  btnText: {
    fontSize: 18,
    fontWeight: "500",
  },
  registerSection: {
    flexDirection: "column",
    gap: 15,
  },
  alertBase: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
  },
  alertError: {
    backgroundColor: "rgba(239, 68, 68, 0.10)",
    borderColor: "rgba(239, 68, 68, 0.40)",
  },
  alertTextError: {
    color: "#F87171",
    fontSize: 14,
    fontWeight: "500",
  },
  alertSuccess: {
    backgroundColor: "rgba(34, 197, 94, 0.10)", // ~10% fill
    borderColor: "rgba(34, 197, 94, 0.40)", // ~40% border
  },
  btnDisabled: {
    opacity: 0.5,
  },
});
