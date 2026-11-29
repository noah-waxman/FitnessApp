import { useSafeAreaInsets } from "react-native-safe-area-context";
import LongButton from "../../components/LongButton";
import { StyleSheet, View } from "react-native";
import { globalStyles } from "../../globalStyles";
import { useRouter } from "expo-router";

export default function CreateOrSelectFood() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View
      style={[
        globalStyles.defaultContainer,
        { paddingTop: insets.top, paddingBottom: insets.bottom },
      ]}
    >
      <View style={styles.buttons}>
        <LongButton
          text="View Saved Foods"
          color="#175DDC"
          textColor="#FFF"
          onPress={() => router.push("/ViewFoods")}
        ></LongButton>
        <LongButton
          text="Add New Food"
          color="#175DDC"
          textColor="#FFF"
          onPress={() => router.push("/AddFood")}
        ></LongButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  buttons: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
    gap: 15,
  },
});
