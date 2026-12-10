import { StyleSheet, Text, View } from "react-native";
import AppButton from "../../components/AppButton";
import { useSession } from "../../../AuthContext";
import { Colors } from "../../../colors";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ProtectedHome() {
  const insets = useSafeAreaInsets();
  const { signOut } = useSession();
  const handleSignOut = () => {
    const logOut = async () => {
      await signOut();
    };
    logOut();
  };
  return (
    <View
      style={[
        styles.body,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
      <AppButton onPress={handleSignOut}>Sign out</AppButton>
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
});
