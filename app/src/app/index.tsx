import { Pressable, StyleSheet, Text, View } from "react-native";
import { Colors } from "../../colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import AppText from "../components/AppText";
import AppButton from "../components/AppButton";
import { useRouter } from "expo-router";

export default function Home() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View
      style={[
        styles.body,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
      <View style={styles.hero}>
        <AppText style={styles.wordmark}>
          CalsPerGram<AppText style={styles.wordmarkAccent}>.</AppText>
        </AppText>
        <AppText style={styles.tagline}>
          Track what you eat, effortlessly.
        </AppText>
      </View>

      <View style={styles.actions}>
        <AppText style={styles.title}>Lets sign you in</AppText>
        <AppButton
          textStyle={styles.loginText}
          onPress={() => router.push("/login-account")}
        >
          Login with email
        </AppButton>
        <View style={styles.registerSection}>
          <AppText>Don't have an account?</AppText>
          <AppButton
            style={undefined}
            onPress={() => router.push("/create-account")}
          >
            <AppText style={styles.registerText}>Register</AppText>
          </AppButton>
        </View>
      </View>
    </View>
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
    paddingBottom: 50,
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
    marginTop: 35,
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
    gap: 10,
  },
  registerText: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: "800",
  },
  loginText: {
    fontSize: 18,
    fontWeight: "400",
  },
});
